import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const baseUrl = new URL(process.argv[2] || process.env.SEO_BASE_URL || 'http://localhost:3000');

async function loadRoutes() {
  const source = await readFile(path.join(projectRoot, 'src/data/seo-routes.ts'), 'utf8');
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  return await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
}

const decode = value => String(value || '')
  .replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#x27;', "'")
  .replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&#x2F;', '/');
const stripTags = value => decode(String(value || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
const attr = (tag, name) => decode(tag.match(new RegExp(`\\s${name}=["']([^"']*)["']`, 'i'))?.[1] || '');
const meta = (html, name) => {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  const tag = tags.find(item => attr(item, 'name').toLowerCase() === name.toLowerCase());
  return tag ? attr(tag, 'content') : '';
};
const linkRel = (html, rel) => {
  const tags = html.match(/<link\b[^>]*>/gi) || [];
  const tag = tags.find(item => attr(item, 'rel').split(/\s+/).includes(rel));
  return tag ? attr(tag, 'href') : '';
};
const normalizePath = href => {
  if (!href || href.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(href)) return null;
  try {
    const url = new URL(href, baseUrl);
    if (url.origin !== baseUrl.origin) return null;
    return url.pathname.replace(/\/$/, '') || '/';
  } catch { return null; }
};
const collectSchemaTypes = value => {
  if (Array.isArray(value)) return value.flatMap(collectSchemaTypes);
  if (!value || typeof value !== 'object') return [];
  const own = Array.isArray(value['@type']) ? value['@type'] : value['@type'] ? [value['@type']] : [];
  return [...own, ...collectSchemaTypes(value['@graph'])];
};

const seoConfig = await loadRoutes();
const routes = seoConfig.seoRoutes;
const errors = [];
const records = [];

for (const route of routes) {
  const url = new URL(route.path, baseUrl);
  const response = await fetch(url, { redirect: 'follow' });
  const html = await response.text();
  const title = stripTags(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]);
  const description = meta(html, 'description');
  const robots = meta(html, 'robots').toLowerCase();
  const canonical = linkRel(html, 'canonical');
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(match => stripTags(match[1]));
  const hrefs = [...html.matchAll(/<a\b[^>]*>/gi)].map(match => attr(match[0], 'href')).filter(Boolean);
  const outgoing = [...new Set(hrefs.map(normalizePath).filter(Boolean))];
  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map(match => ({ src: attr(match[0], 'src'), alt: attr(match[0], 'alt') }));
  const schemas = [];
  for (const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { schemas.push(...collectSchemaTypes(JSON.parse(decode(match[1])))); }
    catch { errors.push(`${route.path}: JSON-LD no válido`); }
  }

  if (!response.ok) errors.push(`${route.path}: HTTP ${response.status}`);
  if (title !== route.title) errors.push(`${route.path}: título distinto del mapa SEO (${JSON.stringify(title)})`);
  if (description !== route.description) errors.push(`${route.path}: meta description distinta del mapa SEO`);
  if (h1s.length !== 1) errors.push(`${route.path}: se esperaba un H1 y se encontraron ${h1s.length}`);
  if (!robots.includes('noindex')) errors.push(`${route.path}: el entorno local debe permanecer noindex`);
  if (canonical) errors.push(`${route.path}: no debe emitir canonical hasta configurar un dominio HTTPS verificado`);
  if (/\bLuma\b/.test(stripTags(html))) errors.push(`${route.path}: conserva branding público de Luma`);
  if (images.some(image => !image.alt.trim())) errors.push(`${route.path}: contiene una imagen sin texto alternativo`);
  if (route.schema === 'MedicalWebPage' && (!schemas.includes('MedicalWebPage') || !schemas.includes('BreadcrumbList'))) errors.push(`${route.path}: faltan MedicalWebPage o BreadcrumbList`);
  if (route.schema === 'Article' && (!schemas.includes('Article') || !schemas.includes('BreadcrumbList') || !schemas.includes('FAQPage'))) errors.push(`${route.path}: faltan Article, BreadcrumbList o FAQPage`);
  if (route.indexable && route.schema === 'WebPage' && (!schemas.includes('WebPage') || !schemas.includes('BreadcrumbList'))) errors.push(`${route.path}: faltan WebPage o BreadcrumbList`);
  if (route.indexable && route.schema === 'CollectionPage' && (!schemas.includes('CollectionPage') || !schemas.includes('BreadcrumbList'))) errors.push(`${route.path}: faltan CollectionPage o BreadcrumbList`);
  if (route.path === '/' && (!schemas.includes('Organization') || !schemas.includes('WebSite'))) errors.push('/: faltan Organization o WebSite');

  records.push({ path: route.path, status: response.status, indexableWhenPublic: route.indexable, title, description, h1: h1s[0] || '', robots, canonical: canonical || null, outgoing, incoming: [], schemas: [...new Set(schemas)], images: images.length });
}

const configured = new Set(routes.map(route => route.path));
for (const record of records) {
  for (const outgoing of record.outgoing) {
    const target = records.find(item => item.path === outgoing);
    if (target) target.incoming.push(record.path);
    if (!configured.has(outgoing)) {
      const response = await fetch(new URL(outgoing, baseUrl), { redirect: 'manual' });
      if (response.status >= 400) errors.push(`${record.path}: enlace interno roto a ${outgoing} (HTTP ${response.status})`);
    }
  }
}

for (const record of records.filter(item => item.indexableWhenPublic && item.path !== '/')) {
  if (record.incoming.length === 0) errors.push(`${record.path}: ruta indexable huérfana`);
}

const titleDuplicates = records.filter(item => item.indexableWhenPublic).filter((item, index, list) => list.findIndex(other => other.title === item.title) !== index);
const descriptionDuplicates = records.filter(item => item.indexableWhenPublic).filter((item, index, list) => list.findIndex(other => other.description === item.description) !== index);
if (titleDuplicates.length) errors.push(`Títulos duplicados: ${titleDuplicates.map(item => item.path).join(', ')}`);
if (descriptionDuplicates.length) errors.push(`Descriptions duplicadas: ${descriptionDuplicates.map(item => item.path).join(', ')}`);

for (const keyword of seoConfig.approvedEducationalKeywords) {
  const mapped = routes.filter(route => route.approvedKeyword === keyword);
  if (mapped.length !== 1) errors.push(`La palabra clave aprobada ${JSON.stringify(keyword)} debe estar asignada una vez; encontrada ${mapped.length}`);
}
const unexpectedTargets = routes.filter(route => route.approvedKeyword && !seoConfig.approvedEducationalKeywords.includes(route.approvedKeyword));
if (unexpectedTargets.length) errors.push(`Objetivos educativos no aprobados: ${unexpectedTargets.map(route => route.approvedKeyword).join(', ')}`);

const robotsResponse = await fetch(new URL('/robots.txt', baseUrl));
const robotsText = await robotsResponse.text();
if (!/Disallow:\s*\//i.test(robotsText)) errors.push('robots.txt local no bloquea el rastreo');
const sitemapResponse = await fetch(new URL('/sitemap.xml', baseUrl));
const sitemapText = await sitemapResponse.text();
if (/<url>/i.test(sitemapText) || /localhost/i.test(sitemapText)) errors.push('sitemap local contiene URLs publicables o localhost');

const shop = records.find(record => record.path === '/shop');
if (!shop?.robots.includes('noindex')) errors.push('/shop debe permanecer noindex');
const shopHtml = await (await fetch(new URL('/shop', baseUrl))).text();
if (/Referencia provisional|Precio sintético|Simulación visual|Datos verificados visualmente|Referencias no disponibles para venta/i.test(stripTags(shopHtml))) errors.push('/shop conserva copy técnico o provisional dirigido al usuario');
if (/Comprar ahora|Finalizar compra|Pago seguro/i.test(stripTags(shopHtml))) errors.push('/shop utiliza lenguaje propio de una venta real');
const productPaths = [...new Set([...shopHtml.matchAll(/<a\b[^>]*href=["'](\/shop\/[^"'?#]+)["']/gi)].map(match => match[1]))];
for (const productPath of productPaths) {
  const response = await fetch(new URL(productPath, baseUrl));
  const html = await response.text();
  const title = stripTags(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]);
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(match => stripTags(match[1]));
  const h2s = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].map(match => stripTags(match[1]));
  const requiredHeadings = ['Características principales', 'Composición e información verificada', 'Diferencias entre presentaciones', 'Información de seguridad relevante'];
  if (!response.ok) errors.push(`${productPath}: HTTP ${response.status}`);
  if (!/^.+: información y características \| saludonnet$/.test(title)) errors.push(`${productPath}: el título no sigue el patrón de producto aprobado`);
  if (h1s.length !== 1) errors.push(`${productPath}: se esperaba un H1 y se encontraron ${h1s.length}`);
  if (!h2s.includes(`¿Qué es ${h1s[0]}?`)) errors.push(`${productPath}: falta el H2 de definición del producto`);
  for (const heading of requiredHeadings) if (!h2s.includes(heading)) errors.push(`${productPath}: falta el H2 ${JSON.stringify(heading)}`);
  if (!meta(html, 'robots').toLowerCase().includes('noindex')) errors.push(`${productPath}: la ficha de producto sin elegibilidad verificada debe permanecer noindex`);
}
for (const pathName of ['/cart', '/checkout', '/order-confirmation']) {
  const record = records.find(item => item.path === pathName);
  if (!record?.robots.includes('noindex')) errors.push(`${pathName} debe permanecer noindex`);
}

const report = { generatedAt: new Date().toISOString(), baseUrl: baseUrl.origin, mode: 'local-preview-noindex', routeCount: records.length, errorCount: errors.length, errors, routes: records };
await mkdir(path.join(projectRoot, 'artifacts/seo'), { recursive: true });
await writeFile(path.join(projectRoot, 'artifacts/seo/validation-report.json'), `${JSON.stringify(report, null, 2)}\n`);

if (errors.length) {
  console.error(`SEO validation failed with ${errors.length} issue(s):`);
  errors.forEach(error => console.error(`- ${error}`));
  process.exitCode = 1;
} else {
  console.log(`SEO validation passed for ${records.length} configured routes.`);
  console.log('Local preview is noindex, emits no canonical, and has an empty sitemap by design.');
}
