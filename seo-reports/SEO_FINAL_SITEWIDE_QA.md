# QA final site-wide: enlazado, localización y dominio

Fecha: 2026-11-26  
Veredicto: **PASS WITH LIMITATIONS**

La implementación local cumple el alcance autorizado. La limitación que impide un PASS absoluto es externa: el dominio público no responde, por lo que DNS, certificado, hosting y redirecciones no pueden verificarse.

## Resumen verificable

- Páginas auditadas: 29 (28 indexables + borrador directo).
- Artículos auditados: 10 (9 aprobados + 1 borrador).
- Enlaces internos: 1.032 → 1.042.
- Enlaces contextuales: 197 → 207.
- Enlaces editoriales añadidos: 13.
- Enlaces al borrador corregidos/retirados: 3.
- Rotos: 0. Redirecciones internas: 0. Huérfanos indexables: 0.
- Profundidad máxima: 2 clics.
- Etiquetas inglesas `Blog` detectadas en render antes/después: 168/0.
- `/blog` y `/blog/[slug]`: rutas preservadas.
- Contacto: HTTP 200 local, H1 único, metadata propia, canonical/OG oficiales, JSON-LD válido, sitemap, header/footer y formulario renderizado.
- Responsive: sin overflow en las superficies cubiertas a 390, 768 y 1440 px.
- Sitemap: 28 URLs canónicas, todas HTTP 200 local.
- Dominio obsoleto en salida SEO: 0.

## Archivos fuente modificados en esta tarea

1. `src/app/bienestar-intimo/page.tsx`
2. `src/app/blog/page.tsx`
3. `src/app/problemas-de-ereccion/page.tsx`
4. `src/app/relaciones-de-pareja/page.tsx`
5. `src/app/salud-sexual-masculina/page.tsx`
6. `src/components/blog-article-card.tsx`
7. `src/components/blog-article.tsx`
8. `src/components/site-header.tsx`
9. `src/data/approved-guides.ts`
10. `src/data/seo-routes.ts`

Además se generaron los seis informes solicitados. No se modificaron CSS, portada, catálogo, precios, cesta, checkout, pedidos, pagos, APIs, administración, autenticación, base de datos, Prisma, seguridad, correo ni configuración no relacionada.

## Protección por hashes

Se creó `/tmp/saludonnet-final-linking-pre.sha256` antes de editar (116 archivos bajo `src` y `prisma`). La comprobación final marca exactamente los diez archivos autorizados anteriores y ningún otro. `src/generated/prisma` quedó idéntico pese a la regeneración del build. Frente a `/tmp/saludonnet-seo-baseline.sMUSDp`, las diferencias adicionales corresponden a implementaciones SEO/contacto/blog ya documentadas en el informe previo; no aparecen cambios en las áreas comerciales o de seguridad protegidas. `.next/` es un artefacto generado.

## Pruebas ejecutadas

| Prueba | Resultado real |
| --- | --- |
| ESLint (`npm run lint`) | PASS |
| TypeScript (`npx tsc --noEmit`) | PASS |
| Build (`npm run build`) | PASS, 46 páginas estáticas/SSG |
| Unitarias | PASS, 27/27 |
| Blog SEO producción | PASS, 10/10; 9 en sitemap, draft excluido |
| Validador SEO de producción equivalente | PASS, 29 rutas, 0 errores |
| Rastreo de enlaces | PASS, 1.042 enlaces, 0 rotos, 0 redirects |
| Anchors/localización | PASS, anchors nuevos naturales; 0 etiquetas inglesas objetivo |
| Canonical/OG/JSON-LD | PASS local; 29 rutas, JSON válido |
| Sitemap | PASS local, 28 URLs únicas y canónicas |
| Robots | PASS local; producción permite y desarrollo bloquea |
| Contacto | PASS local; metadata, H1, formulario y responsive |
| Browser smoke | PASS a 390/768/1440 px |
| Hash de protegidos | PASS; solo diez archivos autorizados |
| Auditor SEO global en desarrollo | FAIL esperado: 60 hallazgos preexistentes de fichas demo |
| Auditor global invocado contra producción por loopback | FAIL, 39; el script interpreta cualquier host local como desarrollo y espera noindex/sin sitemap. No es válido para evaluar un build público compilado con el origen oficial |
| Dominio público | BLOCKED; herramienta web inaccesible y `curl` timeout 15 s |

## Los 60 fallos de desarrollo

Se reprodujeron sin ocultarlos. Son diez URLs demo (`gel-limpiador-facial`, `crema-hidratante-facial`, `crema-corporal-hidratante`, `champu-suave`, `acondicionador-capilar`, `gel-de-ducha`, `balsamo-labial`, `crema-de-manos`, `cepillo-de-dientes`, `hilo-dental`) multiplicadas por seis aserciones: patrón de title y cinco H2 esperados (definición, características, composición, presentaciones y seguridad).

La causa sigue siendo el auditor aplicando una plantilla de producto publicado a borradores demo `noindex,nofollow`. Preexistían, no afectan producción (las diez rutas devuelven 404 allí) y no son defectos SEO de producción. No se cambió el catálogo ni se inventó información para forzar el resultado.

## Borrador y límites editoriales

El artículo pendiente conserva estado `draft`, URL directa, canonical, aviso visible, `noindex,follow` y exclusión del sitemap. Ya no recibe enlaces públicos desde `/blog`. No se modificó ni se publicó. Se mantiene la limitación menor ya conocida: no emite `og:url` mientras es `noindex`.

## Requisitos externos restantes

1. Configurar/verificar DNS, TLS y hosting del dominio oficial.
2. Verificar redirecciones HTTP→HTTPS y apex→www tras desplegar.
3. Mantener el borrador sin indexar hasta revisión profesional documentada.

No se desplegó, instaló, confirmó ni envió ningún cambio.
