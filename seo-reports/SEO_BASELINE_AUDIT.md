# Auditoría SEO de referencia

Fecha: 2026-11-26

## Alcance y contexto

- Marca detectada: **saludonnet**.
- Idioma: español de España (`es-ES`).
- Mercado objetivo: España.
- Actividad permitida: parafarmacia online; no es una farmacia y no puede vender medicamentos.
- Dominio de producción: **no disponible**. `NEXT_PUBLIC_SITE_URL` no produce una URL HTTPS pública válida en el entorno auditado. En esta situación el sitio se sirve deliberadamente con `noindex`, sin canonical y con sitemap vacío.
- Palabra clave navegacional principal: `saludonnet`.

No fue posible obtener `git status`: el directorio `.git` suministrado no contiene un repositorio Git utilizable. Se preservaron los archivos comerciales, de base de datos, API, autenticación, seguridad y despliegue mediante un alcance de cambios limitado y validaciones antes/después.

## Inventario

- 45 rutas generadas por Next.js en el build, incluidas rutas públicas, privadas y API.
- 27 rutas centrales incluidas en el mapa SEO y auditadas mediante HTML renderizado.
- 9 artículos de blog generados estáticamente.
- 6 guías dinámicas incluidas en las 27 rutas centrales.
- 0 fichas de producto publicadas: los diez registros de `src/data/products.ts` son borradores no publicados.
- 40 archivos de imagen bajo `public/images`.

## Resultados técnicos de referencia

- Las 27 rutas configuradas devolvieron HTTP 200 en local.
- Todas las rutas auditadas tuvieron título, descripción y exactamente un H1.
- No se detectaron títulos ni descripciones duplicados en las rutas indexables configuradas.
- No se detectaron imágenes renderizadas sin atributo `alt`.
- JSON-LD válido en el comprobador local; se encontraron `Organization`, `WebSite`, `BreadcrumbList`, `Article`, `MedicalWebPage`, `CollectionPage`, `WebPage` y `FAQPage` según la plantilla.
- No se detectaron enlaces internos rotos en las rutas configuradas.
- En local: `robots.txt` bloquea todo, no se emiten canonicals y el sitemap está vacío por diseño.
- En producción configurada: `metadataFor` genera canonical propio para cada ruta indexable y el sitemap usa el mismo origen HTTPS.

## Hallazgos prioritarios

1. Crítico: falta configurar y verificar el dominio HTTPS de producción. Sin él no existe indexación intencionada.
2. Crítico legal/editorial: existen rutas y artículos heredados sobre medicamentos. No se ampliaron, eliminaron, redirigieron ni desindexaron porque el encargo prohíbe cambios destructivos automáticos; requieren una decisión explícita y revisión jurídica/profesional.
3. Alto: la intención de la portada mezclaba guías sanitarias con una propuesta visible de parafarmacia. Se corrigió el título y la descripción para priorizar marca y actividad real.
4. Alto: el `robots.txt` público permitía rastrear rutas privadas y transaccionales. Se añadieron exclusiones para `/admin/`, `/api/`, cesta, checkout y confirmación.
5. Alto: no hay catálogo verificable publicado. No es responsable crear categorías o fichas indexables hasta contar con productos, marcas, formatos, composiciones y disponibilidad revisados.
6. Medio: no hay datos de Search Console, analítica, backlinks ni métricas de campo de Core Web Vitals.

## Rendimiento y móvil

La prueba de navegador confirmó ausencia de desbordamiento horizontal a 390, 768 y 1440 px. El build usa `next/image`, imágenes WebP y carga prioritaria de la imagen principal. Los artefactos Lighthouse preexistentes se revisaron, pero no se presentan como medición nueva ni como datos de campo. LCP, INP y CLS reales requieren CrUX/Search Console o RUM de producción.

## Fuentes de criterio

- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Contenido útil y centrado en las personas](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [AEMPS: venta de medicamentos por Internet](https://www.aemps.gob.es/informa/medIlegales/informacion-sobre-la-venta-de-medicamentos-a-traves-de-sitios-web-y-aplicaciones-para-moviles/)

