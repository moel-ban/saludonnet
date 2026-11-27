# Auditoría final de enlazado interno

Fecha: 2026-11-26  
Origen de producción usado para la verificación local: `https://www.saludonnet24.es`  
Resultado: **PASS WITH LIMITATIONS**

## Alcance y método

Se rastrearon las 28 URLs indexables del sitemap y la URL directa del borrador `noindex`: 29 páginas, incluidos los diez artículos. El inventario por ocurrencia está en `SEO_INTERNAL_LINK_GRAPH.csv` e incluye origen, destino, anchor, ubicación, tipo, estado HTTP, indexabilidad, enlaces entrantes/salientes, profundidad y relevancia.

| Métrica | Antes | Después | Cambio |
| --- | ---: | ---: | ---: |
| Enlaces internos | 1.032 | 1.042 | +10 netos |
| Enlaces contextuales | 197 | 207 | +10 netos |
| Destinos internos únicos | 33 | 32 | -1 (se retiró el borrador del índice público) |
| Enlaces rotos | 0 | 0 | 0 |
| Enlaces con redirección | 0 | 0 | 0 |
| Huérfanos indexables | 0 | 0 | 0 |
| Profundidad máxima indexable | 2 | 2 | 0 |

Se añadieron 13 enlaces editoriales relevantes desde hubs y guías existentes hacia artículos aprobados. Se corrigieron tres enlaces del índice `/blog` que exponían el borrador (imagen, título y CTA). El resultado neto es +10.

## Arquitectura resultante

- `/salud-sexual-masculina` enlaza contenido aprobado sobre deseo/erección/eyaculación y testosterona.
- `/problemas-de-ereccion` actúa como hub para la guía extensa, dificultad para mantener la erección y problemas a partir de los 50.
- `/bienestar-intimo` conecta seguridad con efectos secundarios y hábitos.
- `/relaciones-de-pareja` conecta con artículos aprobados sobre respuesta sexual y dificultad para mantener la erección; no enlaza el borrador.
- Las guías de causas, salud cardiovascular y efectos secundarios enlazan artículos aprobados directamente relacionados.
- La portada no se modificó y sigue siendo el destino principal de la marca `saludonnet`.

## Enlaces entrantes por artículo

Los recuentos incluyen navegación, tarjeta del índice, enlaces dentro del texto y bloques editoriales.

| Artículo | Antes | Después | Profundidad | Indexable |
| --- | ---: | ---: | ---: | --- |
| `disfuncion-erectil-causas-evaluacion-tratamiento` | 16 | 18 | 2 | Sí |
| `sildenafilo-que-es-como-funciona` | 7 | 7 | 2 | Sí |
| `viagra-que-es-para-que-sirve-opciones` | 5 | 5 | 2 | Sí |
| `salud-sexual-masculina-ereccion-deseo-eyaculacion` | 5 | 7 | 2 | Sí |
| `no-puedo-mantener-la-ereccion` | 12 | 14 | 2 | Sí |
| `testosterona-baja-hombres-causas-sintomas` | 3 | 4 | 2 | Sí |
| `problemas-ereccion-50-anos` | 7 | 9 | 2 | Sí |
| `como-mejorar-la-ereccion-habitos-consejos` | 6 | 8 | 2 | Sí |
| `efectos-secundarios-sildenafilo` | 5 | 7 | 2 | Sí |
| Borrador `salud-sexual-masculina-pareja-ereccion-ansiedad` | 3 | 0 | No alcanzable | No (`noindex,follow`) |

## Calidad de anchors

Los nuevos anchors describen el tema en español natural y varían según el contexto. No se añadieron “haz clic aquí”, bloques ocultos, enlaces transaccionales de medicamentos ni enlaces a páginas privadas. La repetición más alta corresponde a elementos legítimos de navegación global (`Artículos`, `Catálogo`, `Preguntas frecuentes`).

## Limitaciones

El estado HTTP se verificó contra el build local de producción. El dominio público no respondió y la comprobación externa permanece BLOQUEADA.
