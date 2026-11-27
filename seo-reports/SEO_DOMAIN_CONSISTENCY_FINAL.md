# Consistencia final del dominio de producción

Fecha: 2026-11-26  
Origen autorizado: `https://www.saludonnet24.es`  
Resultado local: **PASS**. Resultado público: **BLOCKED**.

## Build local de producción

Se verificaron 29 rutas: las 28 indexables del sitemap y el borrador directo. Todas devolvieron HTTP 200 y utilizaron el origen oficial en canonicals y datos estructurados. Las 28 indexables emitieron `og:url` oficial; el borrador conserva la ausencia de `og:url` ya documentada mientras permanece `noindex,follow`.

- Metadata base: origen oficial mediante `NEXT_PUBLIC_SITE_URL` de producción.
- Canonicals: HTTPS, hostname `www`, path correcto y sin query strings.
- Open Graph: origen oficial y `es_ES`.
- Organization, WebSite, páginas, BlogPosting y BreadcrumbList: URLs oficiales y JSON válido.
- Sitemap y robots: origen oficial.
- Referencias SEO renderizadas a localhost, `127.0.0.1`, dominios temporales, HTTP o hostname sin `www`: 0.
- Referencias de producción obsoletas corregidas en esta tarea: 0; no existían.

Las referencias a localhost que permanecen en código son fallbacks y utilidades deliberadas de desarrollo/seguridad, no salida SEO del build de producción. Las referencias médicas y servicios externos legítimos se preservaron.

## Verificación pública

La herramienta web no pudo abrir portada, `/blog`, `/contact`, sitemap ni robots. `curl -I --max-time 15 https://www.saludonnet24.es/` terminó con timeout (`exit 28`). Por tanto, DNS, TLS, hosting, redirección HTTP→HTTPS y redirección apex→www están **BLOCKED** y no se declaran operativos.

Requisito externo: desplegar/verificar el build con `NEXT_PUBLIC_SITE_URL=https://www.saludonnet24.es` y repetir desde una red pública.
