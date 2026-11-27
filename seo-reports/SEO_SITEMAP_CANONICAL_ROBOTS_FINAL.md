# Verificación final de sitemap, canonicals y robots

Fecha: 2026-11-26  
Resultado local: **PASS**

## Canonicals y Open Graph

- 28/28 páginas indexables: canonical único y `og:url` del origen oficial.
- Borrador: canonical oficial, `noindex,follow`, sin `og:url` y sin entrada en sitemap.
- Portada: Next serializa el origen sin barra final; la URL normalizada equivale a `https://www.saludonnet24.es/` y no existe una canonical competidora.
- JSON-LD: todos los bloques analizados son parseables; `lang="es-ES"` y `og:locale="es_ES"` son consistentes.

## Inventario completo del sitemap (28)

1. `https://www.saludonnet24.es/`
2. `https://www.saludonnet24.es/salud-sexual-masculina`
3. `https://www.saludonnet24.es/problemas-de-ereccion`
4. `https://www.saludonnet24.es/guias/causas-de-la-disfuncion-erectil`
5. `https://www.saludonnet24.es/guias/cuando-consultar-al-urologo`
6. `https://www.saludonnet24.es/guias/salud-cardiovascular-masculina`
7. `https://www.saludonnet24.es/guias/efectos-secundarios-de-medicamentos`
8. `https://www.saludonnet24.es/guias/como-verificar-un-medicamento-en-cima`
9. `https://www.saludonnet24.es/guias/farmacia-online-autorizada-espana`
10. `https://www.saludonnet24.es/viagra`
11. `https://www.saludonnet24.es/sildenafilo`
12. `https://www.saludonnet24.es/tadalafilo`
13. `https://www.saludonnet24.es/sildenafilo-vs-tadalafilo`
14. `https://www.saludonnet24.es/bienestar-intimo`
15. `https://www.saludonnet24.es/relaciones-de-pareja`
16. `https://www.saludonnet24.es/blog`
17. `https://www.saludonnet24.es/about`
18. `https://www.saludonnet24.es/faq`
19. `https://www.saludonnet24.es/contact`
20. `https://www.saludonnet24.es/blog/disfuncion-erectil-causas-evaluacion-tratamiento`
21. `https://www.saludonnet24.es/blog/sildenafilo-que-es-como-funciona`
22. `https://www.saludonnet24.es/blog/viagra-que-es-para-que-sirve-opciones`
23. `https://www.saludonnet24.es/blog/salud-sexual-masculina-ereccion-deseo-eyaculacion`
24. `https://www.saludonnet24.es/blog/no-puedo-mantener-la-ereccion`
25. `https://www.saludonnet24.es/blog/testosterona-baja-hombres-causas-sintomas`
26. `https://www.saludonnet24.es/blog/problemas-ereccion-50-anos`
27. `https://www.saludonnet24.es/blog/como-mejorar-la-ereccion-habitos-consejos`
28. `https://www.saludonnet24.es/blog/efectos-secundarios-sildenafilo`

Todas devolvieron HTTP 200 en el build local. No hay duplicados, borradores, admin, API, login, cart, checkout, confirmación, fichas demo ni rutas `noindex`. Los artículos conservan su fecha editorial real; no se alteraron fechas artificialmente.

## Robots

Producción local devuelve HTTP 200, `Allow: /`, bloquea `/admin/`, `/api/`, `/cart`, `/carrito`, `/checkout` y `/order-confirmation`, y referencia sitemap/Host oficiales. No contiene un `Disallow: /` global.

Desarrollo devuelve `Disallow: /`, páginas con `noindex,nofollow`, sin canonical y sitemap vacío. Las protecciones de preview/desarrollo se preservaron.
