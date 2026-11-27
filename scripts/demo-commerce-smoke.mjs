import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

const baseUrl = process.argv[2] || 'http://127.0.0.1:3000';
const productSlugs = [
  'gel-limpiador-facial', 'crema-hidratante-facial', 'crema-corporal-hidratante',
  'champu-suave', 'acondicionador-capilar', 'gel-de-ducha', 'balsamo-labial',
  'crema-de-manos', 'cepillo-de-dientes', 'hilo-dental',
];
const expectedPrices = ['8,90 €', '12,90 €', '11,90 €', '9,90 €', '9,90 €', '6,90 €', '4,90 €', '5,90 €', '3,90 €', '2,90 €'];
const browserPort = 9334;
const profile = await mkdtemp(path.join(tmpdir(), 'saludonnet-demo-browser-'));
const browser = spawn(process.env.CHROMIUM_PATH || 'chromium', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
  `--remote-debugging-port=${browserPort}`, `--user-data-dir=${profile}`, 'about:blank',
], { stdio: 'ignore' });
const delay = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));
const check = (condition, message) => { if (!condition) throw new Error(message); };

async function browserEndpoint() {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${browserPort}/json/version`);
      if (response.ok) return;
    } catch {}
    await delay(100);
  }
  throw new Error('Chromium did not expose its debugging endpoint.');
}

let socket;
try {
  const checkoutStatus = await fetch(`${baseUrl}/api/checkout`).then(response => response.json());
  check(checkoutStatus.enabled === true, 'The controlled local checkout is not enabled.');
  check((await fetch(`${baseUrl}/api/demo-checkout`)).status === 410, 'The removed simulated checkout endpoint is still active.');
  const detailResponses = await Promise.all(productSlugs.map(slug => fetch(`${baseUrl}/shop/${slug}`).then(async response => ({ status: response.status, html: await response.text() }))));
  check(detailResponses.every(response => response.status === 200), 'At least one P1–P10 detail page is unavailable.');
  check(detailResponses.every((response, index) => response.html.replace(/\u00a0|&nbsp;/g, ' ').includes(expectedPrices[index])), 'A detail page price differs from its card fixture.');

  await browserEndpoint();
  const target = await (await fetch(`http://127.0.0.1:${browserPort}/json/new?${encodeURIComponent('about:blank')}`, { method: 'PUT' })).json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });

  let commandId = 0;
  const pending = new Map();
  const browserErrors = [];
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const task = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) task.reject(new Error(`${task.method}: ${message.error.message} ${JSON.stringify(task.params)}`));
      else task.resolve(message.result);
    }
    if (message.method === 'Runtime.exceptionThrown') browserErrors.push(message.params.exceptionDetails.text);
    if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') browserErrors.push(message.params.entry.text);
  });
  const command = (method, params = {}) => new Promise((resolve, reject) => {
    commandId += 1;
    pending.set(commandId, { resolve, reject, method, params });
    socket.send(JSON.stringify({ id: commandId, method, params }));
  });
  const evaluate = async expression => {
    const result = await command('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  };
  const waitFor = async (expression, message) => {
    for (let attempt = 0; attempt < 100; attempt += 1) {
      if (await evaluate(expression)) return;
      await delay(100);
    }
    throw new Error(message);
  };
  const navigate = async pathname => {
    await command('Page.navigate', { url: `${baseUrl}${pathname}` });
    await delay(150);
    await waitFor('document.readyState === "complete"', `Navigation did not complete: ${pathname}`);
    await delay(250);
  };
  const normalizedPrices = async selector => evaluate(`Array.from(document.querySelectorAll(${JSON.stringify(selector)}), element => element.textContent.trim().replace(/\\u00a0/g, ' '))`);

  await Promise.all([command('Page.enable'), command('Runtime.enable'), command('Log.enable')]);
  await command('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

  await navigate('/');
  await evaluate('localStorage.clear()');
  await navigate('/');
  await waitFor('document.querySelectorAll(".selection-section .product-card").length === 10', 'Homepage did not render ten demo cards.');
  check(JSON.stringify(await normalizedPrices('.selection-section .product-price')) === JSON.stringify(expectedPrices), 'Homepage demo prices do not match P1–P10 fixtures.');
  check(await evaluate('document.querySelectorAll(".selection-section [data-commerce-mode=demo]").length === 10'), 'Homepage cards are not clearly marked as demo products.');
  await waitFor('document.querySelector("[data-product-id=P1] .add-button")?.disabled === false', 'Homepage product controls did not hydrate.');
  await evaluate('document.querySelector("[data-product-id=P1] .add-button").click()');
  await delay(500);
  const firstAddState = await evaluate(`({
    disabled: document.querySelector('[data-product-id=P1] .add-button')?.disabled,
    cartLabel: document.querySelector('.cart-link')?.getAttribute('aria-label'),
    storage: localStorage.getItem('saludonnet-demo-cart-v1'),
  })`);
  check(firstAddState.storage?.includes('"P1"'), `First add did not persist P1: ${JSON.stringify(firstAddState)}`);
  await waitFor('document.querySelector(".cart-link")?.getAttribute("aria-label")?.includes("1 artículo")', 'First add did not update the cart counter.');
  await evaluate('document.querySelector("[data-product-id=P1] .add-button").click()');
  await waitFor('document.querySelector(".cart-link")?.getAttribute("aria-label")?.includes("2 artículos")', 'Duplicate add did not update the cart counter.');

  await navigate('/shop');
  await waitFor('document.querySelectorAll(".product-card").length === 10', 'Shop did not render ten demo cards.');
  check(JSON.stringify(await normalizedPrices('.product-card .product-price')) === JSON.stringify(expectedPrices), 'Shop demo prices do not match P1–P10 fixtures.');
  await evaluate(`(() => { const input = document.querySelector('.search-box input'); const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; setter.call(input, 'hilo dental'); input.dispatchEvent(new Event('input', { bubbles: true })); })()`);
  await waitFor('document.querySelectorAll(".product-card").length === 1 && document.querySelector(".product-card")?.dataset.productId === "P10"', 'Shop search stopped working.');
  await evaluate(`(() => { const input = document.querySelector('.search-box input'); const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; setter.call(input, ''); input.dispatchEvent(new Event('input', { bubbles: true })); })()`);
  await waitFor('document.querySelectorAll(".product-card").length === 10', 'Clearing shop search did not restore the catalog.');
  await evaluate('Array.from(document.querySelectorAll(".category-tabs button")).find(button => button.textContent.includes("Higiene bucal")).click()');
  await waitFor('document.querySelectorAll(".product-card").length === 2', 'Shop category filtering stopped working.');
  await evaluate('Array.from(document.querySelectorAll(".category-tabs button")).find(button => button.textContent.includes("Todos")).click()');
  await waitFor('document.querySelectorAll(".product-card").length === 10', 'All-products filter did not restore the catalog.');
  await evaluate('document.querySelector("[data-product-id=P2] .add-button").click()');
  await waitFor('document.querySelector(".cart-link")?.getAttribute("aria-label")?.includes("3 artículos")', 'Adding a second product did not update the cart counter.');

  await navigate('/carrito');
  await waitFor('document.querySelectorAll(".cart-row").length === 2', 'Cart did not consolidate duplicate products into two lines.');
  check(await evaluate('document.querySelector("[data-cart-item=P1] output")?.textContent === "2"'), 'P1 duplicate quantity was not consolidated.');
  check(await evaluate('document.querySelector(".summary-total strong")?.textContent.includes("30,70")'), 'Initial cart total is incorrect.');
  await evaluate(`document.querySelector('[data-cart-item="P2"] button[aria-label^="Aumentar"]').click()`);
  await waitFor('document.querySelector("[data-cart-item=P2] output")?.textContent === "2"', 'Quantity increase did not work.');
  check(await evaluate('document.querySelector(".summary-total strong")?.textContent.includes("43,60")'), 'Updated cart total is incorrect.');
  await evaluate('document.querySelector("[data-cart-item=P2] .remove-button").click()');
  await waitFor('document.querySelectorAll(".cart-row").length === 1', 'Removing a product did not work.');
  check(await evaluate('document.querySelector(".summary-total strong")?.textContent.includes("17,80")'), 'Cart total after removal is incorrect.');
  await command('Page.reload');
  await delay(150);
  await waitFor('document.readyState === "complete" && document.querySelector("[data-cart-item=P1] output")?.textContent === "2"', 'Cart did not survive refresh.');

  await evaluate(`localStorage.setItem('saludonnet-demo-cart-v1', '[]')`);
  await navigate('/');
  await waitFor('document.querySelector("[data-product-id=P1] select[data-pack-choice=select]")?.options.length === 4', 'Product card pack selector did not render four approved variants.');
  await evaluate(`(() => { const select = document.querySelector('[data-product-id=P1] select[data-pack-choice=select]'); const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set; setter.call(select, 'demo-pack-10'); select.dispatchEvent(new Event('change', { bubbles: true })); })()`);
  await waitFor('document.querySelector("[data-product-id=P1] .product-price")?.textContent.includes("89,00")', 'Card did not display the selected pack price.');
  await evaluate('document.querySelector("[data-product-id=P1] .add-button").click()');
  await waitFor('localStorage.getItem("saludonnet-demo-cart-v1")?.includes("demo-pack-10")', 'Card did not add the selected pack variant.');

  await evaluate(`localStorage.setItem('saludonnet-demo-cart-v1', '[]')`);
  await navigate('/shop/gel-limpiador-facial');
  await waitFor('document.querySelectorAll("[data-pack-choice=buttons] [role=radio]").length === 4', 'Product detail did not render four approved variants.');
  await evaluate(`Array.from(document.querySelectorAll('[data-pack-choice=buttons] [role=radio]')).find(button => button.dataset.variantId === 'demo-pack-20').click()`);
  await waitFor('document.querySelector(".detail-purchase-price strong")?.textContent.includes("178,00")', 'Detail did not display the selected pack price.');
  check(await evaluate('document.querySelector(".detail-purchase-panel")?.dataset.selectedUnits === "20" && document.querySelector(".detail-purchase-panel")?.dataset.selectedPriceCents === "17800"'), 'Detail did not expose the selected pack size and price.');
  for (let index = 0; index < 9; index += 1) await evaluate('document.querySelector(".detail-add-button").previousElementSibling.querySelector("button:last-of-type").click()');
  await waitFor('document.querySelector(".detail-quantity-control output")?.textContent === "10"', 'Pack quantity did not reach the existing cap.');
  check(await evaluate('document.querySelector(".detail-quantity-control button[aria-label=\\"Aumentar cantidad\\"]")?.disabled === true'), 'Existing MAX_QUANTITY cap was weakened for packs.');
  for (let index = 0; index < 9; index += 1) await evaluate('document.querySelector(".detail-add-button").previousElementSibling.querySelector("button:first-of-type").click()');
  await waitFor('document.querySelector(".detail-quantity-control output")?.textContent === "1"', 'Pack quantity did not return to one pack.');
  await evaluate('document.querySelector(".detail-add-button").click()');
  await waitFor('localStorage.getItem("saludonnet-demo-cart-v1")?.includes("demo-pack-20")', 'Detail did not add one pack of twenty units.');
  await navigate('/carrito');
  await waitFor('Boolean(document.querySelector("[data-cart-variant=demo-pack-20]"))', 'Cart did not show the selected pack variant.');
  check(await evaluate('document.querySelector("[data-cart-variant=demo-pack-20] .cart-variant-label")?.textContent.includes("Pack de 20 unidades")'), 'Cart did not label the units in the pack.');
  check(await evaluate('document.querySelector("[data-cart-variant=demo-pack-20] .cart-line-pricing")?.textContent.includes("por pack (20 unidades)")'), 'Cart did not distinguish packs from units.');
  check(await evaluate('document.querySelector(".summary-total strong")?.textContent.includes("178,00")'), 'Pack cart total is incorrect.');

  await evaluate(`localStorage.setItem('saludonnet-demo-cart-v1', JSON.stringify([{ id: 'P1', variantId: 'demo-unit', quantity: 2 }]))`);
  await navigate('/carrito');
  await waitFor('document.querySelector(".cart-link")?.getAttribute("aria-label")?.includes("2 artículos")', 'Restoring the pre-pack cart state failed.');

  await navigate('/shop');
  await waitFor('document.querySelector("[data-product-id=P10] .add-button")?.disabled === false', 'Shop product controls did not hydrate after navigation.');
  await evaluate('document.querySelector("[data-product-id=P10] .add-button").click()');
  await waitFor('document.querySelector(".cart-link")?.getAttribute("aria-label")?.includes("3 artículos")', 'P10 was not added after navigation.');
  await navigate('/checkout');
  await waitFor('document.querySelector("h1")?.textContent === "Datos de entrega"', 'Demo checkout did not open.');
  check(await evaluate(`JSON.stringify(Array.from(document.querySelectorAll('.checkout-customer-form label'), label => label.textContent.trim())) === JSON.stringify(['Nombre','Apellidos','Correo electrónico','Teléfono','Dirección','Código postal','Ciudad','Provincia'])`), 'Checkout does not expose the exact eight customer fields.');
  check(await evaluate('getComputedStyle(document.querySelector(".checkout-layout")).gridTemplateColumns.split(" ").length === 2'), 'Desktop checkout is not using two columns.');
  check(await evaluate('document.querySelectorAll(".checkout-summary-product").length === 2'), 'Checkout summary does not list every cart line.');
  await evaluate('document.querySelector(".checkout-form").requestSubmit()');
  await waitFor('document.querySelectorAll(".field-error").length > 0', 'Checkout did not show validation feedback.');
  check(await evaluate(`Array.from(document.querySelectorAll('.field-error'), node => node.textContent).includes('Introduce tu nombre.')`), 'Checkout does not show specific Spanish field errors.');
  await evaluate(`(() => {
    const values = { firstName: 'Cliente', lastName: 'Demostración', email: 'demo@example.invalid', phone: '+34 600 000 000', address: 'Calle de prueba 1', postalCode: '28001', city: 'Madrid', province: 'Madrid' };
    for (const [name, value] of Object.entries(values)) document.querySelector('[name="' + name + '"]').value = value;
    document.querySelector('.checkout-form').requestSubmit();
  })()`);
  await waitFor('document.querySelector("h1")?.textContent === "Revisa tu pedido"', 'Valid checkout data did not reach review.');
  check(await evaluate('document.querySelector(".summary-total strong")?.textContent.includes("20,70")'), 'Checkout total is inconsistent with the cart.');
  await evaluate('document.querySelector(".checkout-acknowledgement input").click()');
  await delay(250);
  const checkoutState = await evaluate(`({
    checked: document.querySelector('.checkout-acknowledgement input')?.checked,
    button: Array.from(document.querySelectorAll('.checkout-form button')).at(-1)?.textContent || '',
  })`);
  check(checkoutState.checked && checkoutState.button.includes('Confirmar pedido'), `Real checkout review is incomplete: ${JSON.stringify(checkoutState)}`);

  await command('Emulation.setDeviceMetricsOverride', { width: 768, height: 1024, deviceScaleFactor: 1, mobile: true });
  await evaluate(`localStorage.setItem('saludonnet-demo-cart-v1', JSON.stringify([{ id: 'P1', variantId: 'demo-unit', quantity: 1 }]))`);
  await navigate('/checkout');
  await waitFor('document.querySelectorAll(".checkout-customer-form input").length === 8', 'Tablet checkout did not render all customer inputs.');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Tablet checkout has horizontal overflow.');
  check(await evaluate('getComputedStyle(document.querySelector(".checkout-layout")).gridTemplateColumns.split(" ").length === 1'), 'Tablet checkout did not switch to one column.');

  await command('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await navigate('/');
  check(await evaluate('document.querySelectorAll(".selection-section .product-card").length === 10'), 'Mobile homepage does not show ten cards.');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Mobile homepage has horizontal overflow.');
  await navigate('/shop');
  await waitFor('document.querySelectorAll(".product-card").length === 10', 'Mobile shop does not show ten cards.');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Mobile shop has horizontal overflow.');
  await navigate('/shop/gel-limpiador-facial');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Mobile product detail has horizontal overflow.');
  await navigate('/checkout');
  await waitFor('document.querySelectorAll(".checkout-customer-form input").length === 8', 'Mobile checkout did not render all customer inputs.');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Mobile checkout has horizontal overflow.');
  check(await evaluate('Array.from(document.querySelectorAll(".checkout-customer-form input")).every(input => input.getBoundingClientRect().height >= 48)'), 'Mobile checkout inputs are too small for comfortable touch use.');
  check(browserErrors.length === 0, `Browser errors: ${browserErrors.join('; ')}`);

  console.log('Local commerce smoke passed: ten prices, 10/20/30 pack variants, search/filter, cart behavior, totals, quantity cap, validation, real checkout review, removed simulated endpoint, and desktop/mobile layouts. No order was submitted.');
} finally {
  socket?.close();
  browser.kill('SIGTERM');
  if (browser.exitCode === null) await Promise.race([once(browser, 'exit'), delay(2_000)]);
  await rm(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
}
