# Verificación SEO final independiente

Fecha: 2026-11-26  
Proyecto: saludonnet  
Alcance: control de calidad y regresión de la implementación SEO anterior.

## Veredicto

**PASS WITH LIMITATIONS — Available checks passed, but some verification remains blocked.**

Las comprobaciones disponibles de tipos, lint, build, HTML, metadatos, datos estructurados, enlaces, responsive y seguridad no muestran una regresión causada por los cambios SEO. No es posible emitir un `PASS` incondicional porque no existe un repositorio Git utilizable, falta el dominio público real, los dos smokes de checkout están bloqueados por configuración y las dos integraciones PostgreSQL requieren bases de prueba aisladas no disponibles. El contenido YMYL heredado y su inclusión en el sitemap público requieren revisión profesional y legal.

## 1. Estado Git y alcance exacto

Los cuatro comandos exigidos no pudieron producir evidencia de diff:

| Comando | Exit code | Resultado |
|---|---:|---|
| `git status --short` | 128 | `fatal: not a git repository` |
| `git diff --stat` | 129 | No existe repositorio Git utilizable |
| `git diff` | 129 | No existe repositorio Git utilizable |
| `git diff --cached` | 129 | No existe índice Git utilizable |

El directorio `.git` suministrado es un marcador sin metadatos de repositorio. Por tanto, no se puede afirmar una comparación byte a byte con HEAD ni separar con certeza cambios preexistentes del usuario. La evidencia disponible es el registro de la ejecución anterior, el contenido actual, las marcas de modificación y el alcance de las operaciones observadas.

### Archivos fuente modificados deliberadamente

1. `src/app/layout.tsx`: descripción de `Organization`.
2. `src/app/robots.ts`: exclusiones de rastreo para rutas privadas y transaccionales.
3. `src/data/seo-routes.ts`: title y description de portada; en esta auditoría se corrigió la frase inexacta `catálogo revisado` por `catálogo sujeto a revisión antes de publicarse`.

### Archivos creados

- Los 13 informes originales de `seo-reports/`.
- Este informe, `SEO_FINAL_INDEPENDENT_VERIFICATION.md`.

### Otros archivos tocados por herramientas

- `artifacts/seo/validation-report.json`: reescrito por `npm run check:seo` con la fecha y los resultados de la última ejecución.
- `src/generated/prisma/**`: sus marcas de tiempo se actualizaron porque `typecheck` y `build` ejecutan `prisma generate`. Sin Git no se puede demostrar si el contenido generado cambió, pero no se editó manualmente el cliente ni se modificaron el schema o las migraciones.
- `.next/**`: artefactos de compilación regenerados. Se restauró al final un build normal sin el origen HTTPS ficticio usado en la prueba temporal.

La afirmación anterior de “solo tres archivos fuente más informes” es correcta para las ediciones manuales, pero era incompleta si se interpretaba como todos los archivos del filesystem tocados: también se regeneraron el informe automático, Prisma Client y `.next`.

## 2. Protección de funcionalidad

No existe diff Git para una prueba absoluta. La evidencia disponible indica que los archivos protegidos conservan fechas anteriores al trabajo SEO del 26 de noviembre:

| Área | Evidencia inspeccionada | Resultado |
|---|---|---|
| Diseño, hero y layout visible | `src/app/page.tsx` (25 nov), `src/app/globals.css` (25 nov) | Sin edición SEO observada |
| Navegación y footer | `site-header.tsx` (24 nov), `site-footer.tsx` (22 nov) | Sin edición SEO observada |
| Catálogo y precios | `products.ts` (24 nov), `commerce/catalog.ts` (24 nov), `shop-catalog.tsx` (25 nov) | Sin edición SEO observada; pruebas de precios pasan |
| Carrito | `cart-provider.tsx` (24 nov) | Sin edición SEO observada |
| Checkout/API | `checkout/page.tsx` (25 nov), `api/checkout/route.ts` (24 nov) | Sin edición SEO observada; smoke bloqueado por configuración |
| Pedidos | `server/orders.ts` (24 nov) | 11 pruebas de pedidos pasan |
| Admin/autenticación | `admin/layout.tsx` (22 nov), `server/auth.ts` (24 nov) | Sin edición SEO observada; acceso no autenticado sigue protegido |
| Seguridad | `server/security.ts` y `next.config.ts` (24 nov) | 6 pruebas pasan; browser smoke confirma protecciones |
| Correo | `server/email.ts` (24 nov) | Sin edición SEO observada; pruebas unitarias pasan |
| Base de datos | `prisma/schema.prisma` y migraciones (22–24 nov) | Sin edición SEO observada; integraciones omitidas por falta de DB aislada |
| Variables y despliegue | `.env`, `.env.local`, `next.config.ts`, `package.json` (23–24 nov) | Sin edición SEO observada |

El browser smoke verificó que las rutas restringidas no aparecen, el checkout falla cerrado, admin UI/API permanece protegido y no existe overflow a 390, 768 o 1440 px. Esto complementa, pero no sustituye, el diff ausente.

## 3. Verificación de marca

| Señal | Evidencia | Estado |
|---|---|---|
| Keyword principal | `saludonnet` | Verificada |
| Title de inicio | `saludonnet \| Parafarmacia online y cuidado personal` | Verificado |
| H1 | `Cuidado personal y bienestar \| saludonnet` | Verificado |
| Meta description | Describe parafarmacia, España y catálogo sujeto a revisión | Corregida y verificada |
| Menciones visibles | Logo/cabecera, H1, secciones, enlaces de artículos y footer | Verificadas, sin densidad artificial |
| Organization | Nombre `saludonnet`, descripción de parafarmacia española | Verificado |
| WebSite | Nombre `saludonnet`, `es-ES`, publisher enlazado | Verificado |
| Open Graph | Site name, title y description coinciden con el mapa SEO | Verificado |
| Canonical | `/` usa el origen público cuando existe | Verificado con origen HTTPS ficticio; dominio real pendiente |
| Enlaces de marca | Cabecera y footer apuntan a `/`; artículos usan enlace de marca contextual | Verificados |
| Canibalización | `/about` usa intención institucional diferenciada | Sin conflicto de marca demostrado |

La portada sigue siendo el destino primario para la consulta navegacional `saludonnet`.

## 4. Matriz de estrategias

| Estrategia | Estado | Evidencia concreta |
|---|---|---|
| Brand-first SEO | IMPLEMENTED AND VERIFIED | Title, description, H1, Organization, WebSite, OG y enlaces de marca |
| Search Intent Optimization | PARTIALLY IMPLEMENTED | Portada alineada; el resto conserva intenciones existentes y el bloque YMYL necesita decisión |
| Topical Authority | REPORT ONLY | Arquitectura segura propuesta, sin crear categorías sin catálogo real |
| Keyword Gap Analysis | REPORT ONLY | CSV con diez oportunidades; volumen y dificultad marcados como no disponibles |
| Useful Programmatic SEO | AUDITED — NO CHANGE REQUIRED | Correctamente descartado por falta de datos e inventario único |
| Information Gain | NOT IMPLEMENTED | No se añadió contenido; hacerlo habría excedido el alcance y requerido revisión |
| AI Overviews Optimization | AUDITED — NO CHANGE REQUIRED | HTML rastreable, schema coherente y sin archivos/schema artificiales para IA |
| Internal Linking | AUDITED — NO CHANGE REQUIRED | 0 enlaces rotos y 0 huérfanas entre rutas configuradas; no se forzaron enlaces |
| Digital PR and Backlinks | REPORT ONLY | Estrategia ética; no se adquirieron enlaces ni se inventaron métricas |
| Content Decay Optimization | BLOCKED BY MISSING DATA | Sin GSC/analítica; fechas y referencias revisadas sin simular frescura |
| E-E-A-T and YMYL | REQUIRES PROFESSIONAL OR LEGAL REVIEW | Fuentes y avisos existen, pero no hay revisión profesional acreditada |
| Long-tail Keywords | REPORT ONLY | Candidatos legales documentados; no implementados sin catálogo |
| Keyword Cannibalization | PARTIALLY IMPLEMENTED | Auditoría y diferenciación de marca; solapamientos YMYL y `/cart`–`/carrito` pendientes |
| Technical SEO | IMPLEMENTED AND VERIFIED | Metadata, noindex, robots, sitemap condicional, JSON-LD, H1, enlaces y responsive |
| GSC and CTR | BLOCKED BY MISSING DATA | No existe acceso/exportación; se documentaron los datos requeridos |

La existencia de un informe no se ha contado como implementación.

## 5. Estado página por página

Se auditaron 37 páginas HTML públicas o accesibles sin autenticación: 27 rutas del mapa SEO, 9 artículos y el alias `/carrito`. Las 36 rutas incluidas en el rastreo ampliado devolvieron 200, tuvieron título único, descripción, exactamente un H1 y JSON-LD parseable. `/carrito` también devolvió 200 y permanece `noindex, nofollow`.

| URL | Estado SEO | Observación |
|---|---|---|
| `/` | Implementada y verificada | Única página on-page modificada; description corregida en esta auditoría |
| `/salud-sexual-masculina` | Técnica correcta; revisión requerida | YMYL |
| `/problemas-de-ereccion` | Técnica correcta; revisión requerida | YMYL y riesgo de solapamiento con artículos |
| `/guias/causas-de-la-disfuncion-erectil` | Técnica correcta; revisión requerida | YMYL |
| `/guias/cuando-consultar-al-urologo` | Técnica correcta; revisión requerida | YMYL |
| `/guias/salud-cardiovascular-masculina` | Técnica correcta; revisión requerida | YMYL |
| `/guias/efectos-secundarios-de-medicamentos` | Técnica correcta; revisión requerida | Contenido farmacológico heredado |
| `/guias/como-verificar-un-medicamento-en-cima` | Técnica correcta; revisión requerida | Contenido farmacológico heredado |
| `/guias/farmacia-online-autorizada-espana` | Técnica correcta; revisión legal requerida | Debe diferenciar farmacia y parafarmacia |
| `/viagra` | Técnica correcta; revisión requerida | Contenido farmacológico heredado; no ampliado |
| `/sildenafilo` | Técnica correcta; revisión requerida | Contenido farmacológico heredado; no ampliado |
| `/tadalafilo` | Técnica correcta; revisión requerida | Contenido farmacológico heredado; no ampliado |
| `/sildenafilo-vs-tadalafilo` | Técnica correcta; revisión requerida | Contenido farmacológico heredado; no ampliado |
| `/bienestar-intimo` | Técnica correcta; revisión requerida | YMYL |
| `/relaciones-de-pareja` | Técnica correcta; revisión requerida | Enlazado contextual relativamente débil |
| `/blog` | Técnica correcta; revisión requerida | Hub de contenido YMYL |
| `/about` | Técnica correcta | Requiere completar identidad legal solo con datos reales |
| `/faq` | Técnica correcta | Mezcla soporte comercial y sanitario; no se modificó |
| `/contact` | Técnica correcta; revisión requerida | La coordinación sanitaria anunciada no está públicamente acreditada |
| `/shop` | Noindex correcto | Cero productos publicados; no debe indexarse todavía |
| `/age-policy` | Noindex correcto | Sin objetivo orgánico prioritario |
| `/privacy` | Noindex correcto | Página legal |
| `/terms` | Noindex correcto | Página legal |
| `/shipping` | Noindex correcto | Condiciones pendientes de confirmación |
| `/cart` | Noindex correcto | Ruta transaccional |
| `/carrito` | Noindex correcto | Alias duplicado; redirección requiere aprobación |
| `/checkout` | Noindex y X-Robots correctos | Ruta transaccional y privada |
| `/order-confirmation` | Noindex y X-Robots correctos | Ruta privada |
| `/blog/disfuncion-erectil-causas-evaluacion-tratamiento` | Técnica correcta; revisión requerida | YMYL |
| `/blog/sildenafilo-que-es-como-funciona` | Técnica correcta; revisión requerida | Farmacológico |
| `/blog/viagra-que-es-para-que-sirve-opciones` | Técnica correcta; revisión requerida | Farmacológico |
| `/blog/salud-sexual-masculina-ereccion-deseo-eyaculacion` | Técnica correcta; revisión requerida | YMYL |
| `/blog/no-puedo-mantener-la-ereccion` | Técnica correcta; revisión requerida | YMYL |
| `/blog/testosterona-baja-hombres-causas-sintomas` | Técnica correcta; revisión requerida | YMYL |
| `/blog/problemas-ereccion-50-anos` | Técnica correcta; revisión requerida | YMYL |
| `/blog/como-mejorar-la-ereccion-habitos-consejos` | Técnica correcta; revisión requerida | YMYL |
| `/blog/efectos-secundarios-sildenafilo` | Técnica correcta; revisión requerida | Farmacológico |

No se encontraron títulos duplicados, descriptions ausentes, HTTP distinto de 200, H1 múltiples/ausentes ni JSON-LD inválido en esas 36 rutas rastreadas. El comprobador central detectó 0 enlaces rotos y 0 rutas indexables configuradas huérfanas. No se corrigieron canonicals porque la lógica existente era consistente.

## 6. Competidores

Los ocho competidores y URLs se volvieron a abrir el 26 de noviembre de 2026:

| Competidor | URL verificada | Relevancia española observable | Resultado |
|---|---|---|---|
| Atida / Mifarma | https://www.atida.com/es-es/sobre-nosotros | Cosmética, facial, corporal e higiene en versión ES | Válida y relevante |
| PromoFarma | https://www.promofarma.com/ | Catálogo español de parafarmacia/cosmética | Válida y relevante con cautela: también ofrece medicamentos mediante estructura autorizada ajena al proyecto |
| Dosfarma | https://www.dosfarma.com/cosmetica-y-belleza/ | Categorías españolas de cosmética y cuidado | Válida y relevante |
| Easypara | https://www.easypara.es/ | Dominio ES, higiene, belleza y complementos | Válida y relevante |
| OnFarmacia | https://www.onfarmacia.es/ | Parafarmacia, cosmética y categorías de cuidado | Válida y relevante |
| beFarmacia | https://www.befarmacia.es/tienda-online | Dermocosmética, higiene y ortopedia | Válida y relevante |
| Farma2Go | https://farma2go.com/collections/cosmetica | Cosmética y cuidado facial/corporal | Válida y relevante con cautela por su condición de farmacia |
| Farmaciasdirect | https://www.farmaciasdirect.es/pages/condiciones-de-compra | Separa vendedor de parafarmacia y oficina de farmacia | Válida y relevante con cautela por venta autorizada de OTC ajena a saludonnet |

Las oportunidades documentadas —dermocosmética, cuidado facial/corporal/capilar, bucodental, higiene, complementos y ortopedia menor— aparecen en las páginas verificadas y encajan con las clases permitidas del proyecto. No se publicaron ni estimaron volúmenes, dificultad, rankings, tráfico o backlinks. Las recomendaciones quedan condicionadas a inventario real y revisión regulatoria.

## 7. Robots, sitemap y canonicals

Se hizo una compilación temporal con `NEXT_PUBLIC_SITE_URL=https://seo-verification.invalid`. Ese origen es ficticio y se usó únicamente para verificar la rama de producción; después se restauró el build normal sin dominio público.

- `/` y `/about`: `index, follow`, canonical y `og:url` en el mismo origen HTTPS ficticio.
- `/shop`: `noindex, follow`, sin canonical.
- `/checkout`: `noindex, nofollow`, sin canonical y con `X-Robots-Tag` equivalente.
- `robots.txt`: permite `/` y excluye `/admin/`, `/api/`, `/cart`, `/carrito`, `/checkout` y `/order-confirmation`.
- No se bloquean `/_next/`, imágenes, CSS, JS ni otros assets públicos.
- No existe `Disallow: /` en la rama pública; sí existe deliberadamente cuando no hay dominio configurado.
- Sitemap: 28 URLs, todas del mismo origen ficticio; excluye admin, API, shop, legales/transaccionales noindex y confirmación.
- No apareció `localhost` en canonical, OG, sitemap o robots de la rama pública.

Limitación: el dominio HTTPS real sigue sin estar configurado/verificado. La consistencia de la lógica está comprobada, pero la salida real de producción permanece pendiente.

Problema pendiente: el sitemap incluye rutas farmacológicas heredadas. No se retiraron ni se cambió su indexación porque esa decisión es destructiva/editorial y requiere aprobación, además de revisión jurídica y profesional.

## 8. Checkout e integraciones

Los fallos son preexistentes respecto a la edición SEO y reproducibles sin tocar configuración:

- `security-smoke.mjs` exige que `GET /api/checkout` emita cookie. La ruta solo lo hace si el checkout real está configurado o si `controlledTestOrderingConfigured()` devuelve `true`.
- El modo controlado exige simultáneamente `APP_ENV=test`, `NODE_ENV=development`, host local, bases llamadas `saludonnet_test`, secretos válidos, SMTP de prueba y ausencia de Vercel.
- La auditoría usa `next start`, donde `NODE_ENV=production`; por diseño el modo controlado no puede activarse.
- `demo-commerce-smoke.mjs` comprueba primero `enabled === true` y falla antes de navegar o enviar un pedido.
- No se habilitó checkout, no se cambiaron flags, no se creó ningún pedido y no se contactó una base de datos de producción.

Clasificación: **BLOCKED BY CONFIGURATION**, no aprobado.

Las integraciones de pedidos y consultas finalizaron con exit 0 pero cada una omitió su única prueba. Exigen opt-in explícito, `APP_ENV=test` y `TEST_DATABASE_URL` separada de `DATABASE_URL`. Clasificación: **SKIPPED / BLOCKED BY MISSING ISOLATED TEST DATABASE**.

## 9. Resultados de comandos

| Comando/comprobación | Exit | Clasificación | Resultado |
|---|---:|---|---|
| `npm run typecheck` | 0 | PASSED | Prisma generate + TypeScript sin errores |
| `npm run lint` | 0 | PASSED | ESLint sin errores |
| `npm run build` | 0 | PASSED | 45 rutas; build normal restaurado |
| Build temporal con origen HTTPS ficticio | 0 | PASSED | Rama pública renderizada y comprobada |
| `npm run test:orders` | 0 | PASSED | 11/11 |
| `npm run test:security` | 0 | PASSED | 6/6 |
| `npm run test:demo-commerce` | 0 | PASSED | 4/4 |
| `npm run test:consultations` | 0 | PASSED | 6/6 |
| `npm run test:orders:integration` | 0 | SKIPPED | 0 pass, 1 skip |
| `npm run test:consultations:integration` | 0 | SKIPPED | 0 pass, 1 skip |
| `npm run check:seo -- http://127.0.0.1:3000` | 0 | PASSED | 27 rutas, 0 errores |
| Rastreo ampliado | 0 | PASSED | 36 rutas, 0 HTTP/H1/description/title/JSON-LD defects |
| `npm run test:browser` | 0 | PASSED | 390/768/1440, rutas, protecciones y checkout fail-closed |
| Consola del browser | 0 | PASSED | El smoke no detectó errores de navegador |
| `npm run test:security-api` | 1 | BLOCKED | Checkout controlado deshabilitado |
| `npm run test:demo-browser` | 1 | BLOCKED | Checkout controlado deshabilitado |
| Git status/diffs | 128/129 | BLOCKED | Repositorio Git ausente |
| Dominio real/canonicals reales | N/A | BLOCKED | `NEXT_PUBLIC_SITE_URL` público no disponible |

## 10. Problemas nuevos y correcciones

### Corregido

- La meta description de inicio afirmaba `catálogo revisado` pese a que existen cero productos publicados. Se sustituyó por `catálogo sujeto a revisión antes de publicarse`. Es el único cambio fuente de esta auditoría.

### Descubierto, no corregido

- `/admin/login` produce `Administración | saludonnet | saludonnet` por composición de templates. Es una ruta `noindex, nofollow` con `X-Robots-Tag`; impacto orgánico nulo y corregirla excedería el alcance necesario.
- El 404 usa el title de portada, pero incluye `noindex`; es una mejora menor no causada por el cambio SEO.
- `/cart` y `/carrito` duplican intención y contenido, aunque ambas están noindex. Una redirección podría afectar el flujo y requiere aprobación.
- El contenido farmacológico heredado sigue indexable en la rama pública y presente en el sitemap. Requiere decisión explícita, revisión legal y revisión sanitaria real.

## 11. Aprobaciones o datos pendientes

1. Repositorio Git completo o snapshots de referencia para una comparación independiente exacta.
2. Dominio HTTPS real verificado.
3. Base PostgreSQL aislada y opt-in para cada integración.
4. Entorno controlado de checkout conforme a los prerrequisitos existentes.
5. Exportaciones de Search Console de 28 y 90 días.
6. Decisión jurídica/editorial sobre rutas YMYL y farmacológicas.
7. Aprobación para resolver `/cart` frente a `/carrito`, si se desea.

## Evaluación final de regresión

No se detectó regresión de diseño, navegación, catálogo, precios, carrito, checkout, pagos, pedidos, admin, autenticación, API, base de datos, correo, seguridad, variables o despliegue atribuible a las modificaciones SEO. Esta conclusión se apoya en el alcance observado, marcas de modificación y pruebas ejecutadas, pero queda limitada por la ausencia de Git. La única corrección de esta auditoría fue una meta description más precisa y comprobable.

**PASS WITH LIMITATIONS — Available checks passed, but some verification remains blocked.**
