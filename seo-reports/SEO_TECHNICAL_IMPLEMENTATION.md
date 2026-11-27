# Implementación técnica SEO

## Cambios realizados

1. Portada: título cambiado a `saludonnet | Parafarmacia online y cuidado personal`.
2. Portada: descripción alineada con marca, mercado, catálogo revisado y pago contra reembolso.
3. Entidad `Organization`: descripción ajustada a la actividad real de parafarmacia española.
4. `robots.txt` público: exclusión explícita de `/admin/`, `/api/`, `/cart`, `/carrito`, `/checkout` y `/order-confirmation`.

## Comportamiento conservado

- `metadataBase` solo acepta un dominio HTTPS público y no local.
- Los entornos sin dominio válido permanecen `noindex`, sin canonical y con sitemap vacío.
- Las rutas indexables reciben canonical propio únicamente en un entorno público configurado.
- El sitemap contiene solo rutas marcadas como indexables y artículos; no incluye admin, API, cesta, checkout ni confirmación.
- JSON-LD se serializa escapando `<` como `\u003c`.
- No se añadió `meta keywords`, `llms.txt` ni marcado especial para IA.

## No implementado

- Dominio de producción: requiere configuración externa autorizada.
- `lastmod` artificial en páginas estáticas: omitido; solo los artículos usan fechas reales del contenido.
- Redirecciones, cambios de URL, noindex o borrado de contenido heredado: requieren aprobación explícita.
- Marcado de `Product`/`Offer`: no hay productos publicados y no se deben inventar ofertas.
- Datos de valoración/reseñas: no existen datos verificables.

Google indica que las funciones de IA no exigen archivos ni schema especiales; aplican los fundamentos de rastreo, indexación, contenido útil y enlaces internos: [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features).

