import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';

const baseUrl = process.argv[2] || 'http://localhost:3000';
const restrictedSlugs = [
  'cenforce-100-mg', 'cenforce-150-mg', 'cenforce-200-mg', 'cenforce-d',
  'vidalista-20-mg', 'vidalista-40-mg', 'vidalista-60-mg',
  'kamagra-oral-jelly-100-mg', 'super-kamagra', 'vidalista-black-80-mg',
];
const informationalSlugs = [
  'cenforce-100', 'cenforce-150', 'cenforce-200', 'cenforce-d',
  'super-kamagra', 'vidalista-black-80', 'vidalista-60', 'vidalista-20',
  'vidalista-40', 'kamagra-oral-jelly',
];
const productSlugs = [
  'gel-limpiador-facial', 'crema-hidratante-facial', 'crema-corporal-hidratante',
  'champu-suave', 'acondicionador-capilar', 'gel-de-ducha', 'balsamo-labial',
  'crema-de-manos', 'cepillo-de-dientes', 'hilo-dental',
];
const browserPort = 9333;
const profile = await mkdtemp(path.join(tmpdir(), 'saludonnet-browser-'));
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
  const checkout = await (await fetch(`${baseUrl}/api/checkout`)).json();
  check(checkout.enabled === false, 'Ordering must remain disabled while the reviewed catalog is empty.');
  const consultationReadiness = await (await fetch(`${baseUrl}/api/consultations`)).json();
  check(typeof consultationReadiness.enabled === 'boolean', 'Consultation readiness endpoint returned an invalid response.');

  const shopHtml = await (await fetch(`${baseUrl}/shop`)).text();
  check(!/Añadir al carrito|Comprar ahora|Finalizar compra/i.test(shopHtml), 'The public shop exposes commerce controls for restricted medicine drafts.');
  const productStatuses = await Promise.all(restrictedSlugs.map(slug => fetch(`${baseUrl}/shop/${slug}`).then(response => response.status)));
  check(productStatuses.every(status => status === 404), 'A restricted medicine commerce route is publicly reachable.');
  const informationalStatuses = await Promise.all(informationalSlugs.map(slug => fetch(`${baseUrl}/informacion-productos/${slug}`).then(response => response.status)));
  check(informationalStatuses.every(status => status === 200), 'An informational medicine page is unavailable.');
  const informationalHtml = await (await fetch(`${baseUrl}/informacion-productos/cenforce-100`)).text();
  check(!/Añadir al carrito|Comprar ahora|Finalizar compra/i.test(informationalHtml), 'An informational medicine page exposes commerce controls.');
  check(/noindex/i.test(informationalHtml), 'An informational medicine page is not noindex.');
  const draftStatuses = await Promise.all(productSlugs.map(slug => fetch(`${baseUrl}/shop/${slug}`).then(response => response.status)));
  check(draftStatuses.every(status => status === 404), 'An incomplete product draft is publicly reachable.');

  const admin = await fetch(`${baseUrl}/admin/orders`, { redirect: 'manual' });
  check(admin.status === 307 && admin.headers.get('location')?.endsWith('/admin/login'), 'Admin orders are not protected by authentication.');
  const consultationUpdate = await fetch(`${baseUrl}/api/admin/consultations/${crypto.randomUUID()}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Origin: new URL(baseUrl).origin, 'Sec-Fetch-Site': 'same-origin' },
    body: JSON.stringify({ from: 'NEW', to: 'CONTACTED' }),
  });
  check(consultationUpdate.status === 401 || consultationUpdate.status === 403, 'Consultation administration endpoint is not protected by authentication or same-origin controls.');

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
      if (message.error) task.reject(new Error(message.error.message));
      else task.resolve(message.result);
    }
    if (message.method === 'Runtime.exceptionThrown') browserErrors.push(message.params.exceptionDetails.text);
    if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') browserErrors.push(message.params.entry.text);
  });
  const command = (method, params = {}) => new Promise((resolve, reject) => {
    commandId += 1;
    pending.set(commandId, { resolve, reject });
    socket.send(JSON.stringify({ id: commandId, method, params }));
  });
  const evaluate = async expression => {
    const result = await command('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  };
  const waitFor = async (expression, message) => {
    for (let attempt = 0; attempt < 80; attempt += 1) {
      if (await evaluate(expression)) return;
      await delay(100);
    }
    throw new Error(message);
  };
  const navigate = async pathname => {
    await command('Page.navigate', { url: `${baseUrl}${pathname}` });
    await waitFor('document.readyState === "complete"', `Navigation did not complete: ${pathname}`);
    await delay(250);
  };

  await Promise.all([command('Page.enable'), command('Runtime.enable'), command('Log.enable')]);
  await command('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

  await navigate('/shop');
  check(await evaluate('document.querySelectorAll(".catalog-grid article").length === 10'), 'Desktop shop did not render ten informational cards.');
  check(await evaluate(`document.querySelectorAll('.catalog-grid a[href*="informacion-productos"]').length >= 10`), 'Desktop shop does not link to informational product pages.');
  check(await evaluate('document.querySelectorAll(".addButton, .priceValue").length === 0'), 'Desktop shop exposes commerce controls for restricted drafts.');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Shop has desktop horizontal overflow.');

  await navigate('/admin/login');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Admin login has desktop horizontal overflow.');

  await navigate('/blog/disfuncion-erectil-diabetes-glucosa-salud-sexual-masculina');
  check(await evaluate('document.querySelector("h1")?.textContent.includes("Disfunción eréctil y diabetes")'), 'Draft blog article did not render on desktop.');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Draft blog article has desktop horizontal overflow.');

  await command('Emulation.setDeviceMetricsOverride', { width: 768, height: 1024, deviceScaleFactor: 1, mobile: true });
  await navigate('/shop');
  check(await evaluate('document.querySelectorAll(".catalog-grid article").length === 10'), 'Tablet shop did not render ten informational cards.');
  check(await evaluate('document.querySelectorAll(".addButton, .priceValue").length === 0'), 'Tablet shop exposes commerce controls for restricted drafts.');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Shop has tablet horizontal overflow.');
  await navigate('/checkout');
  await waitFor('document.querySelector("h1")?.textContent.includes("Pedidos temporalmente no disponibles")', 'Checkout did not fail closed on tablet.');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Checkout has tablet horizontal overflow.');
  await navigate('/admin/login');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Admin login has tablet horizontal overflow.');
  await navigate('/blog/disfuncion-erectil-diabetes-glucosa-salud-sexual-masculina');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Draft blog article has tablet horizontal overflow.');

  await command('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });

  await navigate('/');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Homepage has mobile horizontal overflow.');
  check(await evaluate('!/(cenforce|vidalista|kamagra|dapoxetina)/i.test(document.querySelector(".selection-section")?.innerText || "")'), 'Homepage product selection exposes a restricted draft.');
  check(await evaluate('document.querySelectorAll(".selection-section .product-card").length === 0'), 'Homepage rendered an unpublished product.');
  check(await evaluate('document.querySelector(".selection-section .catalog-empty") !== null'), 'Homepage does not explain the empty verified catalog.');

  await navigate('/shop');
  check(await evaluate('document.querySelector("h1")?.textContent.trim() === "Catálogo de saludonnet"'), 'Shop did not render.');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Shop has mobile horizontal overflow.');
  check(await evaluate('document.querySelectorAll(".catalog-grid article").length === 10'), 'Mobile shop did not render ten informational cards.');
  check(await evaluate('document.querySelectorAll(".addButton, .priceValue").length === 0'), 'Mobile shop exposes commerce controls for restricted drafts.');

  await navigate('/checkout');
  await waitFor('document.querySelector("h1")?.textContent.includes("Pedidos temporalmente no disponibles")', 'Checkout did not fail closed.');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Checkout has mobile horizontal overflow.');
  check(await evaluate('getComputedStyle(document.querySelector(".button")).display !== "none"'), 'Checkout recovery action is not visible on mobile.');

  await navigate('/admin/login');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Admin login has mobile horizontal overflow.');

  await navigate('/contact');
  if (consultationReadiness.enabled) {
    await waitFor('document.querySelector("form[aria-label=\\"Solicitud general de información\\"] button")?.disabled === false', 'Operational information form did not become available.');
  } else {
    await waitFor('document.querySelector("[role=alert]")?.textContent.includes("no está disponible temporalmente")', 'Unavailable consultation form did not explain its fail-closed state.');
    check(await evaluate('document.querySelector("form[aria-label=\\"Solicitud general de información\\"] button")?.disabled === true'), 'Unavailable information form is still submittable.');
  }
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Contact page has mobile horizontal overflow.');

  await navigate('/blog/disfuncion-erectil-diabetes-glucosa-salud-sexual-masculina');
  check(await evaluate('document.querySelector(".preview-eligibility-note")?.textContent.includes("Borrador editorial")'), 'Draft editorial status is not visible on mobile.');
  check(await evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Draft blog article has mobile horizontal overflow.');
  check(browserErrors.length === 0, `Browser errors: ${browserErrors.join('; ')}`);

  console.log('Browser smoke passed: informational catalog pages are reachable without commerce controls, restricted commerce routes remain 404, consultation readiness matches the UI, checkout fails closed, admin UI/API access is protected, and checked pages do not overflow at 390px, 768px and 1440px.');
} finally {
  socket?.close();
  browser.kill('SIGTERM');
  if (browser.exitCode === null) await Promise.race([once(browser, 'exit'), delay(2_000)]);
  await rm(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
}
