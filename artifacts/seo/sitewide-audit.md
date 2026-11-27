# Auditoría SEO sitewide de saludonnet

Fecha: 19 de noviembre de 2026  
Entorno auditado: `http://localhost:3000`  
Repositorio: `/home/mangusta/Downloads/luma-intimate-store`

## Resumen ejecutivo

- Se identificó una aplicación Next.js 16.4.6 que todavía conservaba la identidad pública «Luma Salud Íntima», páginas temáticas redirigidas a fragmentos del blog, metadatos incompletos y bloqueo global de indexación.
- El proyecto no tiene un dominio público verificado: `.env.local` apunta a localhost. Por seguridad, el entorno actual conserva `noindex`, `robots.txt` bloqueante, no emite canonical y genera un sitemap vacío.
- Cuando se configure `NEXT_PUBLIC_SITE_URL` con un origen HTTPS no local, las 13 páginas marcadas como publicables emitirán `index,follow`, canonical autorreferente y entradas de sitemap. Las rutas comerciales, legales provisionales, carrito y pago seguirán en `noindex`.
- No hay conexión a Google Search Console ni exportación de rendimiento. No se inventaron clics, impresiones, posiciones ni volúmenes de búsqueda.
- El catálogo contiene cuatro referencias fotográficas informativas verificadas solo a partir del envase. No hay precio, stock ni compra; los diez borradores privados de medicamentos siguen excluidos del catálogo público.

## Inventario y decisión por URL

`Canonical publicable` significa que se emitirá únicamente después de configurar un dominio HTTPS verificado.

| URL o patrón | Estado | Indexabilidad | Canonical publicable | Título anterior / situación | Título final | Meta description final | H1 / tema principal | Datos estructurados | Acción |
|---|---:|---|---|---|---|---|---|---|---|
| `/` | 200 | Publicable; local noindex | `/` | Marca y enfoque de Luma | `saludonnet \| Salud Sexual Masculina en España` | Espacio informativo sobre salud sexual masculina, disfunción eréctil, Viagra, sildenafilo y tadalafilo | saludonnet e información de salud sexual masculina | Organization, WebSite | Reescrita y enlazada al clúster principal |
| `/salud-sexual-masculina` | 200 | Publicable; local noindex | Misma URL | Redirección a `#dificultades-de-ereccion` | `Salud Sexual Masculina: Guía en España \| saludonnet` | Guía responsable, problemas de erección, tratamientos y consulta profesional | Guía de salud sexual masculina | MedicalWebPage, BreadcrumbList | Convertida en hub real |
| `/problemas-de-ereccion` | 200 | Publicable; local noindex | Misma URL | Redirección al blog | `Disfunción Eréctil: Causas y Tratamientos \| saludonnet` | Causas, evaluación, opciones de tratamiento y señales de consulta | Disfunción eréctil | MedicalWebPage, BreadcrumbList | Nueva guía fuente-citada |
| `/viagra` | 200 | Publicable; local noindex | Misma URL | No existía | `Viagra: Usos y Precauciones \| saludonnet` | Relación con sildenafilo, uso y precauciones oficiales | Viagra: usos, funcionamiento y precauciones | MedicalWebPage, BreadcrumbList | Nueva guía; sin CTA comercial |
| `/sildenafilo` | 200 | Publicable; local noindex | Misma URL | No existía | `Sildenafilo: Efectos y Seguridad \| saludonnet` | Indicación, farmacología, contraindicaciones y efectos adversos | Sildenafilo: efectos, duración y seguridad | MedicalWebPage, BreadcrumbList | Nueva guía; fuente CIMA |
| `/tadalafilo` | 200 | Publicable; local noindex | Misma URL | No existía | `Tadalafilo: Duración y Precauciones \| saludonnet` | Relación con Cialis, farmacología y precauciones | Tadalafilo: duración, efectos y precauciones | MedicalWebPage, BreadcrumbList | Nueva guía; fuente CIMA |
| `/sildenafilo-vs-tadalafilo` | 200 | Publicable; local noindex | Misma URL | No existía | `Sildenafilo vs Tadalafilo: Diferencias \| saludonnet` | Diferencias de principio activo, alimentos, farmacología y seguridad | Sildenafilo vs tadalafilo | MedicalWebPage, BreadcrumbList | Nueva página comparativa no promocional |
| `/bienestar-intimo` | 200 | Publicable; local noindex | Misma URL | Redirección al blog | `Seguridad de los Tratamientos para la Erección \| saludonnet` | Contraindicaciones y compra segura según fuentes españolas | Seguridad y compra responsable | MedicalWebPage, BreadcrumbList | Convertida en guía de seguridad |
| `/relaciones-de-pareja` | 200 | Publicable; local noindex | Misma URL | Redirección al blog | `Disfunción Eréctil y Relaciones de Pareja \| saludonnet` | Comunicación, presión y búsqueda de ayuda | Disfunción eréctil y pareja | MedicalWebPage, BreadcrumbList | Convertida en guía real |
| `/blog` | 200 | Publicable; local noindex | Misma URL | Blog de bienestar íntimo | `Información sobre Salud Sexual Masculina \| saludonnet` | Recursos existentes sobre dificultades de erección, bienestar y pareja | Información para cuidar tu bienestar íntimo | Organization y WebSite globales | Solo optimización on-page; artículos preservados |
| `/about` | 200 | Publicable; local noindex | Misma URL | Enfoque de compra Luma y catálogo vacío | `Sobre saludonnet y su Enfoque Editorial \| saludonnet` | Propósito, límites editoriales y enfoque responsable | Información clara sobre salud sexual masculina | Organization y WebSite globales | Reorientada a transparencia y fuentes |
| `/faq` | 200 | Publicable; local noindex | Misma URL | FAQ de compra de demostración | `Preguntas Frecuentes sobre Salud Sexual \| saludonnet` | Fuentes, límites, medicamentos y catálogo informativo | Respuestas sobre salud sexual y el sitio | Organization y WebSite globales | Actualizada; no schema FAQPage por prudencia |
| `/contact` | 200 | Publicable; local noindex | Misma URL | Atención al cliente Luma | `Contacto \| saludonnet` | Consultas sobre sitio, fuentes y catálogo; sin atención médica | Contacta con saludonnet | Organization y WebSite globales | Límites clínicos y correo provisional visibles |
| `/shop` | 200 | Noindex | Ninguno | Catálogo informativo Luma | `Catálogo Informativo no Comercial \| saludonnet` | Referencias fotográficas sin precio, stock ni compra | Referencias documentadas con claridad | Organization y WebSite globales | Mantener fuera del índice hasta verificación regulatoria |
| `/shop?categoria=…` | 200 | Noindex | Ninguno | Filtros por query | Hereda `/shop` | Hereda `/shop` | Vista filtrada del catálogo | Ninguno específico | No crear URLs indexables de filtros |
| `/shop/[slug]` | 404 actualmente | Noindex | Ninguno | Plantilla de producto | `{nombre} \| saludonnet` si se publica un registro elegible | Descripción verificada del registro | Ficha individual | Ninguno | Mantener sin params hasta tener registros elegibles |
| `/age-policy` | 200 | Noindex | Ninguno | Título genérico | `Acceso para Adultos \| saludonnet` | Política provisional para contenido adulto | Contenido dirigido a mayores de 18 años | Organization y WebSite globales | Mantener noindex por carácter provisional |
| `/privacy` | 200 | Noindex | Ninguno | Título genérico | `Privacidad \| saludonnet` | Borrador pendiente de identidad y revisión jurídica | Tu privacidad merece claridad | Organization y WebSite globales | Mantener noindex hasta aprobación jurídica |
| `/terms` | 200 | Noindex | Ninguno | Título genérico | `Términos y Condiciones \| saludonnet` | Condiciones provisionales, sin pedidos ni pagos | Condiciones comerciales pendientes | Organization y WebSite globales | Mantener noindex hasta aprobación jurídica |
| `/shipping` | 200 | Noindex | Ninguno | Título genérico | `Envíos y Devoluciones no Disponibles \| saludonnet` | No hay pedidos, envíos ni devoluciones | Condiciones pendientes de configuración | Organization y WebSite globales | Mantener noindex; no enlazada como servicio activo |
| `/cart` | 200 | Noindex | Ninguno | Carrito Luma | `Carrito no Disponible \| saludonnet` | Carrito deshabilitado para referencias informativas | Carrito | Organization y WebSite globales | Sin enlace global y noindex |
| `/checkout` | 200 | Noindex | Ninguno | Pago de demostración Luma | `Pago no Disponible \| saludonnet` | No procesa datos, pedidos ni pagos | Pago deshabilitado | Organization y WebSite globales | Sin enlace global y noindex |
| `/robots.txt` | 200 | Endpoint técnico | N/A | Bloqueo global | Local: `Disallow: /`; público verificado: `Allow: /` y sitemap | N/A | Directiva de rastreo | N/A | Entorno consciente |
| `/sitemap.xml` | 200 | Endpoint técnico | N/A | Emitía URLs de localhost | Vacío localmente; solo URLs indexables en dominio verificado | N/A | Sitemap | N/A | Corregido para evitar localhost |
| Ruta inexistente | 404 | Noindex implícito | Ninguno | 404 | Página no encontrada | N/A | Página no encontrada | Organization y WebSite globales | Comportamiento correcto |

## Arquitectura e interlinking

- Hub: `/salud-sexual-masculina`.
- Subclúster clínico: `/problemas-de-ereccion`, `/viagra`, `/sildenafilo`, `/tadalafilo`, `/sildenafilo-vs-tadalafilo`, `/bienestar-intimo`.
- Subclúster de apoyo: `/relaciones-de-pareja`, `/faq`, `/blog`.
- La portada enlaza seis recursos prioritarios. Cabecera y pie usan enlaces HTML rastreables; cada guía médica incluye breadcrumbs, índice por anclas y tres guías relacionadas.
- El validador comprobó que ninguna ruta publicable configurada queda huérfana y que los enlaces internos resuelven sin errores.

## Riesgos y trabajo pendiente antes de indexar

1. Configurar un dominio HTTPS real y verificado en `NEXT_PUBLIC_SITE_URL`; no usar localhost ni una URL inferida.
2. Sustituir `hola@example.com` por un contacto supervisado e incorporar identidad editorial/empresarial real.
3. Obtener revisión médica/editorial acreditable antes de afirmar autoría o revisión profesional.
4. Conectar Google Search Console para validar cobertura, consultas, clics, impresiones, CTR y canibalización con datos reales.
5. Revisar periódicamente las fichas técnicas enlazadas y registrar fechas de revisión editorial.
6. Mantener las referencias con receta fuera de cualquier flujo de compra.

## Evidencia de validación

El resultado de la última ejecución está en `artifacts/seo/validation-report.json`. El comando descubre las rutas desde `src/data/seo-routes.ts`; no usa un número fijo de páginas.
