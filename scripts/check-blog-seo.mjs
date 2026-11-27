const baseUrl = new URL(process.argv[2] || 'http://127.0.0.1:3000');
const canonicalOrigin = 'https://www.saludonnet24.es';
const approvedSlugs = [
  'disfuncion-erectil-causas-evaluacion-tratamiento',
  'sildenafilo-que-es-como-funciona',
  'viagra-que-es-para-que-sirve-opciones',
  'salud-sexual-masculina-ereccion-deseo-eyaculacion',
  'no-puedo-mantener-la-ereccion',
  'testosterona-baja-hombres-causas-sintomas',
  'problemas-ereccion-50-anos',
  'como-mejorar-la-ereccion-habitos-consejos',
  'efectos-secundarios-sildenafilo',
];
const draftSlug = 'disfuncion-erectil-diabetes-glucosa-salud-sexual-masculina';
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}=["']([^"']*)["']`, 'i'))?.[1] || '';
const errors = [];
const records = [];

for (const slug of [...approvedSlugs, draftSlug]) {
  const path = `/blog/${slug}`;
  const response = await fetch(new URL(path, baseUrl));
  const html = await response.text();
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '';
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  const canonicalTags = [...html.matchAll(/<link\b[^>]*>/gi)].filter(match => attr(match[0], 'rel').split(/\s+/).includes('canonical'));
  const canonical = canonicalTags[0] ? attr(canonicalTags[0][0], 'href') : '';
  const robotsTag = [...html.matchAll(/<meta\b[^>]*>/gi)].find(match => attr(match[0], 'name').toLowerCase() === 'robots');
  const robots = robotsTag ? attr(robotsTag[0], 'content').toLowerCase() : '';
  const schemas = [];
  for (const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try { schemas.push(JSON.parse(match[1].replaceAll('&quot;', '"').replaceAll('&amp;', '&'))); }
    catch { errors.push(`${path}: JSON-LD inválido`); }
  }
  const schemaText = JSON.stringify(schemas);
  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map(match => ({ src: attr(match[0], 'src'), alt: attr(match[0], 'alt') }));
  const internalHrefs = [...new Set([...html.matchAll(/<a\b[^>]*>/gi)].map(match => attr(match[0], 'href')).filter(href => href.startsWith('/')))];

  if (!response.ok) errors.push(`${path}: HTTP ${response.status}`);
  if (!title || h1Count !== 1) errors.push(`${path}: title/H1 inválido`);
  if (canonicalTags.length !== 1 || canonical !== `${canonicalOrigin}${path}`) errors.push(`${path}: canonical incorrecto (${canonical})`);
  if (slug === draftSlug ? !robots.includes('noindex') : robots.includes('noindex')) errors.push(`${path}: robots incorrecto (${robots})`);
  if (!schemaText.includes('BlogPosting') || !schemaText.includes('BreadcrumbList')) errors.push(`${path}: faltan BlogPosting o BreadcrumbList`);
  if (images.some(image => !image.alt.trim())) errors.push(`${path}: imagen sin alt`);
  for (const href of internalHrefs) {
    const linked = await fetch(new URL(href, baseUrl), { redirect: 'manual' });
    if (linked.status >= 400) errors.push(`${path}: enlace roto ${href} (${linked.status})`);
  }
  records.push({ path, status: response.status, title, canonical, robots, images: images.length, internalLinks: internalHrefs.length });
}

const sitemap = await (await fetch(new URL('/sitemap.xml', baseUrl))).text();
for (const slug of approvedSlugs) if (!sitemap.includes(`${canonicalOrigin}/blog/${slug}`)) errors.push(`sitemap: falta ${slug}`);
if (sitemap.includes(draftSlug)) errors.push('sitemap: incluye el borrador');
if (/localhost|127\.0\.0\.1/.test(sitemap)) errors.push('sitemap: contiene origen local');

const robotsText = await (await fetch(new URL('/robots.txt', baseUrl))).text();
if (!robotsText.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`)) errors.push('robots.txt: sitemap incorrecto');
for (const path of ['/admin/', '/api/', '/cart', '/carrito', '/checkout', '/order-confirmation']) {
  if (!robotsText.includes(`Disallow: ${path}`)) errors.push(`robots.txt: falta ${path}`);
}

console.log(JSON.stringify({ baseUrl: baseUrl.origin, canonicalOrigin, records, sitemapIncludesApprovedArticles: approvedSlugs.length, draftExcludedFromSitemap: !sitemap.includes(draftSlug), errors }, null, 2));
if (errors.length) process.exitCode = 1;
