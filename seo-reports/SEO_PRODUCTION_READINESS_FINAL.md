# Verificación final de preparación SEO para producción

Fecha: 2026-11-26  
Marca: `saludonnet`  
Origen oficial: `https://www.saludonnet24.es`  
Alcance: verificación de solo lectura. No se modificó código, configuración, catálogo ni estado editorial. La única escritura deliberada en el repositorio es este informe.

## Veredicto

**PASS WITH LIMITATIONS**

El build local de producción genera correctamente canonicals, Open Graph, datos estructurados, sitemap y robots para el origen oficial. Los 60 fallos del auditor global son falsos positivos exclusivos del catálogo demo de desarrollo y no se reproducen en producción. Persisten cuatro limitaciones: el dominio real no responde y no puede verificarse; el borrador sigue pendiente de revisión profesional; su `og:url` está ausente mientras permanece `noindex`; y el smoke de navegador mostró una ejecución inestable antes de pasar tras reiniciar/calentar el endpoint de contacto.

## 1. Investigación exacta de los 60 fallos

### Resultado general

Los 60 resultados son **10 URLs × 6 aserciones**. En desarrollo, `localDemoCommerceEnabled` es verdadero porque `NODE_ENV=development`; `storefrontProducts` usa entonces los diez borradores locales. Las páginas demo son deliberadamente mínimas y emiten `noindex,nofollow`. El auditor descubre sus enlaces en `/shop`, pero después les aplica una plantilla SEO pensada para fichas públicas aprobadas.

En producción ocurre lo contrario: `localDemoCommerceEnabled=false`, `storefrontProducts=publishedProducts`, no hay productos aprobados y `dynamicParams=false`. Las diez URLs devuelven **404**, no aparecen en sitemap y no son indexables.

La causa existía antes de la implementación SEO. Los archivos responsables y el propio auditor son idénticos al baseline:

- `src/app/shop/[slug]/page.tsx`: `67936168048c727476ff2e725fd45006028d5a0c86e4d6cda3433682b3e63473`
- `src/data/products.ts`: `1bd20a59a202334afac2fd594bbaf67a1513c7c37cb76d41406dd42db348b9e7`
- `src/lib/commerce/catalog.ts`: `4e596110453439ea9f76706d17536548011f94b15874f715450f22e85f8dd339`
- `src/lib/commerce/demo-catalog.ts`: `108f3681ad6fbc8eb19f23e1a7f25e8831bd91ed48972386d636168fb4425727`
- `scripts/check-seo.mjs`: `0691a17e580587edd864fdfd039e102fe707d096588f3ca4bb5771d217d510b8`

### Las diez URLs afectadas

Todas devolvieron en desarrollo HTTP 200, un H1 con el nombre, `h2=[]` y `noindex,nofollow`. Todas devolvieron HTTP 404 en el build de producción.

| Grupo | URL | Title real en desarrollo | Fallos |
| --- | --- | --- | --- |
| U1 | `/shop/gel-limpiador-facial` | `Gel limpiador facial \| saludonnet` | F1–F6 |
| U2 | `/shop/crema-hidratante-facial` | `Crema hidratante facial \| saludonnet` | F1–F6 |
| U3 | `/shop/crema-corporal-hidratante` | `Crema corporal hidratante \| saludonnet` | F1–F6 |
| U4 | `/shop/champu-suave` | `Champú suave \| saludonnet` | F1–F6 |
| U5 | `/shop/acondicionador-capilar` | `Acondicionador capilar \| saludonnet` | F1–F6 |
| U6 | `/shop/gel-de-ducha` | `Gel de ducha \| saludonnet` | F1–F6 |
| U7 | `/shop/balsamo-labial` | `Bálsamo labial \| saludonnet` | F1–F6 |
| U8 | `/shop/crema-de-manos` | `Crema de manos \| saludonnet` | F1–F6 |
| U9 | `/shop/cepillo-de-dientes` | `Cepillo de dientes \| saludonnet` | F1–F6 |
| U10 | `/shop/hilo-dental` | `Hilo dental \| saludonnet` | F1–F6 |

### Las seis aserciones aplicadas a cada URL

Esta tabla, cruzada con U1–U10, identifica y explica individualmente los 60 fallos: U1-F1…U10-F6.

| ID | Aserción fallida | Comportamiento esperado por el auditor | Comportamiento real | Causa | ¿Preexistía? | ¿Afecta producción? | ¿Defecto SEO real? |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F1 | Title no sigue patrón | `<producto>: información y características \| saludonnet` | `<producto> \| saludonnet` | Metadata mínima de la ficha demo no aprobada | Sí, hash idéntico | No; ruta 404 | No. Incompatibilidad del auditor con modo demo |
| F2 | Falta H2 de definición | `¿Qué es <H1>?` | No hay H2 | La ficha demo solo muestra H1, descripción y panel no comercial | Sí | No; ruta 404 | No |
| F3 | Falta `Características principales` | H2 y contenido verificado | No hay H2 | No existen características comerciales verificadas y no deben inventarse | Sí | No; ruta 404 | No |
| F4 | Falta `Composición e información verificada` | H2 y composición confirmada | No hay H2 | Los registros declaran composición pendiente de verificar | Sí | No; ruta 404 | No; añadirla sería engañoso |
| F5 | Falta `Diferencias entre presentaciones` | H2 sobre presentaciones aprobadas | No hay H2 | No hay presentaciones comerciales aprobadas | Sí | No; ruta 404 | No |
| F6 | Falta `Información de seguridad relevante` | H2 con seguridad validada | No hay H2 | No hay ficha de producto publicada ni datos verificados | Sí | No; ruta 404 | No |

Conclusión: existe un **defecto de diseño del test de desarrollo**, porque evalúa borradores demo noindex como si fueran fichas SEO públicas. No existe un defecto SEO equivalente en producción y no debe “arreglarse” publicando información no verificada.

## 2. Resultados SEO de desarrollo

- Auditor global: **FAILED, 60/60 fallos descritos arriba**.
- Todas las rutas públicas muestreadas (`/`, `/blog`, `/contact`, artículo aprobado y borrador) emitieron `noindex,nofollow` y ninguna canonical.
- `robots.txt` de desarrollo: `Disallow: /`.
- Sitemap de desarrollo: sin elementos `<url>`.
- Los diez productos demo son accesibles solo en el modo controlado de desarrollo y permanecen `noindex,nofollow`.
- Las protecciones de desarrollo/preview no se debilitaron.

## 3. Resultados SEO del build local de producción

Auditoría equivalente propia ejecutada sobre el build existente:

- 27 rutas del mapa SEO verificadas.
- 10 artículos verificados.
- 28 URLs en sitemap: 19 páginas informativas indexables + 9 artículos aprobados.
- 10/10 productos borrador: HTTP 404.
- Errores: **0**.
- Advertencias: **1** (ausencia de `og:url` en el borrador noindex).

### Rutas solicitadas

| Salida | Estado local | Resultado |
| --- | --- | --- |
| `https://www.saludonnet24.es/` | PASSED | HTTP local 200; canonical/OG serializados como `https://www.saludonnet24.es`, equivalente normalizado a la raíz con `/`; Organization y WebSite oficiales |
| `https://www.saludonnet24.es/blog` | PASSED | Canonical y `og:url` exactos; `index,follow`; CollectionPage/Breadcrumb |
| `https://www.saludonnet24.es/contact` | PASSED | Canonical y `og:url` exactos; `index,follow`; WebPage/Breadcrumb |
| `https://www.saludonnet24.es/sitemap.xml` | PASSED local | 28 URLs oficiales; sin borradores/noindex/localhost; fechas de artículos 2026-11-22 |
| `https://www.saludonnet24.es/robots.txt` | PASSED local | `Allow: /`; bloqueos privados; sitemap y Host oficiales; no contiene `Disallow: /` |

### Canonicals, Open Graph y JSON-LD

- 19/19 páginas indexables del mapa: canonical único y `og:url` del origen oficial.
- 9/9 artículos aprobados: canonical y `og:url` oficiales, `index,follow`.
- Borrador: canonical oficial, `noindex,follow`, BlogPosting/Breadcrumb oficiales; no aparece en sitemap.
- No se encontró `localhost`, `127.0.0.1`, `seo-verification.invalid` ni otro hostname en canonicals, sitemap, Open Graph o JSON-LD de producción.
- Todos los bloques JSON-LD analizados se pudieron parsear.
- Limitación real de baja severidad: el borrador omite `og:url` porque su metadata condiciona ese campo a `canIndex`. No afecta indexación ni canonical, pero deja incompleta su vista previa social mientras sea accesible como borrador.
- La canonical de portada se serializa sin barra final. `new URL()` la normaliza a `https://www.saludonnet24.es/`; no hay canonical alterna ni conflicto.

### Enlaces internos

- 37 páginas fuente auditadas.
- 33 destinos internos únicos.
- Enlaces internos rotos: **0**.

## 4. Calidad final de los diez artículos

| Artículo | Intención distintiva | Estado |
| --- | --- | --- |
| `disfuncion-erectil-causas-evaluacion-tratamiento` | Causas, evaluación y categorías terapéuticas | Aprobado/indexable |
| `sildenafilo-que-es-como-funciona` | Identidad, mecanismo y seguridad general | Aprobado/indexable |
| `viagra-que-es-para-que-sirve-opciones` | Marca frente a principio activo | Aprobado/indexable |
| `salud-sexual-masculina-ereccion-deseo-eyaculacion` | Diferencias entre dimensiones de la respuesta sexual | Aprobado/indexable |
| `no-puedo-mantener-la-ereccion` | Patrón sintomático de pérdida de erección | Aprobado/indexable |
| `testosterona-baja-hombres-causas-sintomas` | Síntomas, análisis y límites del diagnóstico hormonal | Aprobado/indexable |
| `problemas-ereccion-50-anos` | Evaluación y prevención a partir de los 50 | Aprobado/indexable |
| `como-mejorar-la-ereccion-habitos-consejos` | Hábitos y límites del autocuidado | Aprobado/indexable |
| `efectos-secundarios-sildenafilo` | Reacciones, señales urgentes y farmacovigilancia | Aprobado/indexable |
| `salud-sexual-masculina-pareja-ereccion-ansiedad` | Presión, ansiedad y comunicación en pareja | **Draft/noindex** |

Hallazgos:

- Titles únicos: 10/10. Descriptions únicas: 10/10.
- Recuento: 1.706–2.077 palabras en aprobados; 2.936 en el borrador.
- Estructura: 7–12 H2 por artículo; H3 solo donde existe subdivisión; 0 IDs duplicados; 6–8 FAQ.
- Corpus interno: 379 párrafos; 0 grupos exactos duplicados.
- Similitud parcial: un único par con Jaccard de 5-gramas 0,370, entre FAQ de atención urgente de los dos artículos de sildenafilo. La repetición temática es necesaria por seguridad y las respuestas no son idénticas.
- No se observó keyword stuffing. Las menciones de marca son 2 en cada artículo aprobado y 5 en 2.936 palabras en el borrador; son contextuales.
- El español es natural y profesional. Las introducciones responden a la intención, los cierres no son idénticos y las piezas aportan distinciones específicas.
- Enlaces internos editoriales: 4–5 por registro de datos, además de navegación/breadcrumb; el HTML completo muestra 15–19 enlaces internos por artículo. No hay enlaces transaccionales de medicamentos.
- Las 15 URLs médicas únicas respondieron. Las fuentes pertenecen a AEMPS/CIMA, EAU, MedlinePlus, NHS, NIDDK y MurciaSalud.
- Atribución visible: autor/editor `saludonnet`; se declara que no consta revisión clínica profesional.
- Fechas aprobadas preservadas. El borrador no tiene `datePublished`, conserva etiqueta visible de borrador, `noindex,follow` y exclusión de sitemap.

La originalidad comprobada es **interna al corpus**. No se utilizó un índice de Internet ni un servicio antiplagio, por lo que no se afirma originalidad externa absoluta. La redacción y las fuentes no muestran copia literal en la revisión manual, pero una certificación externa permanece **NOT VERIFIED**.

## 5. Estado del dominio real

- La herramienta web no pudo abrir homepage, blog, contacto, sitemap, robots, apex ni variante HTTP.
- `curl -I https://www.saludonnet24.es/` agotó 12 segundos (`exit 28`).
- DNS, TLS, hosting, HTTP→HTTPS y apex→www: **BLOCKED**.
- La configuración local es correcta, pero no demuestra que exista despliegue público.

Requisito externo: configurar/verificar en el hosting `NEXT_PUBLIC_SITE_URL=https://www.saludonnet24.es`, desplegar el build y repetir las comprobaciones desde una red pública.

## 6. Verificación de archivos protegidos

Comparación contra `/tmp/saludonnet-seo-baseline.sMUSDp`:

- Homepage y diseño: sin cambios (`src/app/page.tsx`, `src/app/globals.css`).
- Navegación y footer: sin cambios.
- Catálogo, precios y reglas de publicación: sin cambios.
- Carrito y checkout: sin cambios.
- APIs: sin cambios.
- Prisma schema y migraciones: sin cambios.
- Admin, autenticación y seguridad: sin cambios.
- Email/outbox: sin cambios.
- Tests unitarios: sin cambios.
- Inventario físico de páginas y rutas API: sin altas o bajas.

Las únicas diferencias bajo `src/` son las autorizadas previamente: ruta dinámica del blog, contacto, sitemap, componentes editoriales del blog, copy/ARIA del formulario de contacto, registro del borrador y el nuevo archivo del artículo. El diff del formulario confirma que `fetch`, payload, validación, endpoint, idempotencia y estados no cambiaron; solo cambiaron textos visibles y la etiqueta accesible.

Cambios de verificación: `scripts/browser-smoke.mjs` incorpora el artículo y la nueva etiqueta del formulario; `scripts/check-blog-seo.mjs` es nuevo. `.next/` y Prisma Client fueron regenerados por el build. El diff final no detectó cambios de contenido en Prisma generado frente al baseline.

## 7. Resultados de pruebas

| Prueba | Resultado | Detalle |
| --- | --- | --- |
| ESLint | PASSED | `npm run lint` |
| TypeScript | PASSED | `npx tsc --noEmit` |
| Build producción | PASSED | 46 páginas estáticas; 10 slugs de blog |
| Unit tests | PASSED | 27/27: orders 11, security 6, demo 4, consultations 6 |
| Auditor SEO desarrollo | FAILED | 60 falsos positivos documentados; no ocultados |
| Auditor SEO producción equivalente | PASSED WITH WARNING | 27 rutas + 10 artículos; 0 errores; OG del draft ausente |
| Auditor blog | PASSED | 10/10; 9 aprobados en sitemap, draft excluido |
| Enlaces internos | PASSED | 37 fuentes, 33 destinos, 0 rotos |
| Canonicals | PASSED | Todos los elegibles oficiales; root normalizado equivalente |
| Sitemap | PASSED local | 28 URLs, origen oficial, sin noindex/draft |
| Robots | PASSED local | Sin `Disallow: /` en producción |
| JSON-LD | PASSED | Bloques parseables; URLs oficiales |
| Browser smoke, intento 1 | FAILED | El formulario no alcanzó el estado esperado dentro del timeout |
| Browser smoke, intento 2 | PASSED | Tras reiniciar/calentar el endpoint; 390/768/1440 px |
| Security API smoke en producción | FAILED / NOT APPLICABLE | Espera cookie de checkout demo; producción correctamente no la emite |
| Security API smoke en desarrollo | PASSED | Entorno para el que fue diseñado |
| Demo browser smoke | PASSED | Entorno local; no se envió pedido |
| Fuentes médicas externas | PASSED | 15/15 accesibles en la herramienta web |
| Originalidad interna | PASSED | 379 párrafos; 0 duplicados exactos |
| Originalidad externa absoluta | NOT VERIFIED | Sin índice web exhaustivo/servicio antiplagio |
| Hash/diff de protegidos | PASSED | Solo diferencias autorizadas |
| Integración con DB | SKIPPED | Requiere base aislada y puede escribir datos; fuera de verificación read-only |
| Dominio real | BLOCKED | Timeout y no accesible mediante herramienta web |

La primera ejecución del browser smoke no debe ocultarse. La evidencia sugiere una inicialización fría/lenta del endpoint de disponibilidad de contacto: una consulta posterior tardó aproximadamente 12 segundos y devolvió `enabled:true`, mientras el test espera unos 8 segundos. No se ha demostrado una causa definitiva; se clasifica como **inestabilidad del test/servicio local** y requiere observación en CI.

## 8. Requisitos restantes

1. Activar/verificar DNS, certificado, hosting y redirecciones del dominio real.
2. Configurar la variable exacta en el entorno externo y volver a desplegar.
3. Mantener el artículo nuevo como draft/noindex hasta revisión profesional documentada.
4. Revisar jurídicamente las condiciones de uso comercial de las imágenes generadas para el proyecto.
5. Decidir en una tarea autorizada futura si el borrador debe emitir `og:url`; no afecta indexación actual.
6. Ajustar en una tarea de QA separada el auditor de desarrollo para no aplicar requisitos de producto publicado a fichas demo noindex, sin suprimir resultados reales.
7. Investigar la latencia fría del endpoint de contacto si se reproduce en CI o producción.

No se realizó despliegue, commit, push, publicación de borradores ni modificación de negocio.
