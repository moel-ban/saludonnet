# Dominio, canonical, sitemap y robots

Fecha: 2026-11-26.

## Configuración aplicada

- Origen oficial: `https://www.saludonnet24.es`.
- `.env.production`: `NEXT_PUBLIC_SITE_URL=https://www.saludonnet24.es`.
- `.env.example` documenta el mismo valor.
- `.env.local` no contiene un origen SEO público; así, desarrollo conserva el modo cerrado.
- No se modificaron otras variables ni secretos.

El código existente de `STORE`, `metadataBase`, Open Graph, Organization, WebSite, BreadcrumbList y BlogPosting consume este origen. No se añadieron dominios hardcoded alternativos.

## Verificación de producción local

- Los nueve artículos aprobados emitieron `index,follow` y un único canonical HTTPS/www autorreferente.
- El borrador emitió `noindex,follow` y canonical autorreferente.
- El sitemap contiene los nueve artículos aprobados y excluye el borrador.
- El sitemap no contiene localhost/127.0.0.1.
- `robots.txt` referencia `https://www.saludonnet24.es/sitemap.xml` y bloquea `/admin/`, `/api/`, `/cart`, `/carrito`, `/checkout` y `/order-confirmation`.
- CSS, JavaScript e imágenes no están bloqueados.

## Verificación de desarrollo

Comprobación específica: `noindex,nofollow`, sin canonical, `Disallow: /` y sitemap sin `<url>`: **PASSED**. El chequeo SEO global de desarrollo terminó `FAILED` por 60 expectativas heredadas sobre fichas de producto que Next expone en modo dev; esas rutas quedan 404 en el build productivo y están fuera del alcance autorizado.

## Estado del dominio público

La apertura mediante navegador de investigación no pudo acceder al dominio. Cuatro solicitudes independientes a HTTPS/www, HTTPS/apex, HTTP/www y HTTP/apex agotaron 12 segundos sin respuesta (`curl` exit 28). Por tanto:

- DNS/TLS/live homepage: **BLOCKED / no verificado**.
- Redirección HTTP → HTTPS: **BLOCKED**.
- Redirección apex → www: **BLOCKED**.
- `https://www.saludonnet24.es/sitemap.xml` y `/robots.txt` en producción real: **BLOCKED**.

La configuración del repositorio está preparada, pero no se afirma que DNS, hosting o despliegue estén activos. En el panel de producción debe existir exactamente `NEXT_PUBLIC_SITE_URL=https://www.saludonnet24.es` y debe realizarse un nuevo build/despliegue.
