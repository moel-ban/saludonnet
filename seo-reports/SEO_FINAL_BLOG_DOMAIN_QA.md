# QA final: blog y dominio

Fecha: 2026-11-26.

## Resultado

La implementación SEO del repositorio está validada. El único bloqueo externo es que el dominio público no respondió, por lo que no puede afirmarse que DNS, TLS, redirecciones o el despliegue estén operativos.

## Matriz de pruebas

| Prueba | Estado | Evidencia |
| --- | --- | --- |
| Baseline y backup | PASSED | `/tmp/saludonnet-seo-baseline.sMUSDp`, permisos 700, hashes previos registrados |
| TypeScript | PASSED | `npx tsc --noEmit` |
| ESLint | PASSED | `npm run lint` |
| Build producción | PASSED | Next 16.4.6, 46 páginas estáticas, 10 slugs blog |
| Unit tests | PASSED | 27/27: pedidos, seguridad, demo y contacto |
| Tests de integración DB | SKIPPED | Requieren base aislada; no se autorizó mutación ni configuración externa |
| Browser smoke | PASSED | 390, 768 y 1440 px; incluye nuevo artículo, contacto, seguridad y checkout fail-closed |
| Rutas de blog | PASSED | 10/10 HTTP 200 en build local |
| Metadata/canonical blog | PASSED | 9 `index,follow`; borrador `noindex,follow`; 10 canonicals oficiales |
| JSON-LD | PASSED | 10 BlogPosting + BreadcrumbList parseables |
| Sitemap | PASSED | 9 artículos aprobados; 0 borradores; sin origen local |
| Robots producción | PASSED | reglas privadas + sitemap oficial |
| Protecciones desarrollo | PASSED | noindex,nofollow; sin canonical; robots cerrado; sitemap vacío |
| SEO audit global desarrollo | FAILED | 60 aserciones heredadas de producto en modo dev; fuera de alcance y 404 en producción |
| Duplicación de contenido | PASSED | Final: 379 párrafos/10 artículos, 0 exactos, 1 par parcial Jaccard 0,370 |
| Canibalización | PASSED | intención primaria distinta asignada a las 10 piezas; borrador no indexable |
| Enlaces internos | PASSED | todos los href internos de las 10 rutas resolvieron sin 4xx |
| Imágenes | PASSED técnico | 27/27 existentes en artículos heredados; nueva imagen existente, alt y sin overflow |
| Licencia de imágenes | BLOCKED | procedencia documentada; condiciones comerciales de OpenAI pendientes de revisión jurídica |
| Fuentes médicas | PASSED técnico/editorial | 14 URLs únicas existentes accesibles y pertinentes |
| Revisión clínica | BLOCKED | no se proporcionó revisor cualificado; declarado en visible y reportes |
| Dominio live/DNS/TLS | BLOCKED | cuatro variantes agotaron tiempo; herramienta web tampoco pudo acceder |
| HTTP/apex redirects | BLOCKED | sin respuesta pública verificable |

## Comparación contra baseline

Cambios deliberados limitados a blog, contacto, dominio y verificación:

- `src/app/blog/[slug]/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/sitemap.ts`
- `src/components/blog-article-card.tsx`
- `src/components/blog-article.tsx`
- `src/components/consultation-form.tsx` (solo copy/ARIA, sin lógica)
- `src/data/blog-articles.ts`
- nuevo `src/data/blog-article-draft.ts`
- `.env.example`, `.env.local`, nuevo `.env.production`
- `scripts/browser-smoke.mjs`, nuevo `scripts/check-blog-seo.mjs`
- ocho informes en `seo-reports/`

Hashes iguales a baseline para homepage, hero dependiente de página, cabecera, footer, catálogo, carrito, checkout, Prisma, `next.config.ts` y `package.json`. `diff -qr` no mostró cambios en APIs, autenticación, administración, email, base de datos, migraciones, precios ni productos. Prisma Client fue regenerado durante build, pero no apareció diferencia de contenido frente al baseline.

## Inventario de rutas

El inventario de archivos `page.tsx`/`route.ts` antes y después es idéntico (36 entradas físicas). Se añadió un slug de blog dentro de la ruta dinámica existente; no se añadió ni eliminó una ruta física, API o página comercial.

## Acción externa pendiente

Configurar/verificar en el entorno de hosting `NEXT_PUBLIC_SITE_URL=https://www.saludonnet24.es`, desplegar el build y repetir DNS, TLS, variantes HTTP/apex, canonical, robots y sitemap contra el dominio real. Mantener el artículo nuevo en `draft` hasta revisión profesional.
