# Auditoría final de contenido del blog

Fecha: 2026-11-26. Auditoría previa a la implementación sobre los nueve artículos existentes; verificación posterior sobre el HTML de producción local.

## Resumen ejecutivo

- Los nueve artículos tienen una intención informativa distinguible, metadata única, un H1, jerarquía H2/H3, FAQ, fuentes institucionales, imágenes con `alt`, enlaces internos y `BlogPosting` + `BreadcrumbList` válidos.
- No se detectaron errores médicos concretos que justificaran reescribir el contenido. Las piezas farmacológicas siguen requiriendo revisión profesional y jurídica por tratarse de contenido YMYL heredado.
- Se preservaron todas las fechas existentes (`publishedAt` y `updatedAt`: 2026-11-22). No hubo cambios médicos sustantivos.
- Mejora transversal aplicada: autor visible `saludonnet`, etiqueta “Última actualización editorial” y declaración expresa de que no consta revisión clínica profesional. Se eliminó así cualquier posible confusión entre edición y revisión médica.
- Las 14 referencias externas únicas respondieron y correspondían a AEMPS/CIMA, EAU, MedlinePlus, NIDDK, NHS o MurciaSalud.
- Las 27 rutas de imagen de los nueve artículos existen, son distintas entre sí, tienen dimensiones declaradas y texto alternativo. La procedencia se documenta en `public/images/IMAGE_MANIFEST.md`; dicho manifiesto exige revisar las condiciones comerciales aplicables, por lo que la licencia se clasifica como **pendiente de verificación jurídica**, no como confirmada.

## Resultados por artículo

El recuento incluye texto visible editorial (títulos de sección y FAQ), no navegación ni pie. “Enlaces” cuenta enlaces editoriales explícitos, incluida la conclusión, no enlaces comunes de cabecera.

| URL | Palabra clave principal | Intención asignada | Palabras | Originalidad | Metadata | Enlaces | Imágenes | Schema/canonical | Revisión médica |
| --- | --- | --- | ---: | --- | --- | ---: | --- | --- | --- |
| `/blog/disfuncion-erectil-causas-evaluacion-tratamiento` | disfunción eréctil causas y tratamiento | Comprender causas, evaluación y categorías de abordaje | 2.069 | Sin duplicados; mayor profundidad diagnóstica del conjunto | Única, adecuada | 4 | 3/3 OK | BlogPosting + Breadcrumb; canonical oficial | No consta |
| `/blog/sildenafilo-que-es-como-funciona` | qué es el sildenafilo y cómo funciona | Entender identidad, mecanismo y seguridad general | 1.885 | Diferenciada por mecanismo y supervisión | Única, adecuada | 6 | 3/3 OK | BlogPosting + Breadcrumb; canonical oficial | No consta; revisión profesional necesaria |
| `/blog/viagra-que-es-para-que-sirve-opciones` | Viagra qué es | Distinguir marca, principio activo y contexto clínico | 1.904 | Diferenciada frente a sildenafilo por intención de marca | Única, adecuada | 6 | 3/3 OK | BlogPosting + Breadcrumb; canonical oficial | No consta; revisión profesional/legal necesaria |
| `/blog/salud-sexual-masculina-ereccion-deseo-eyaculacion` | salud sexual masculina | Comprender diferencias entre deseo, erección, eyaculación y orgasmo | 1.875 | Síntesis temática propia; no duplica el pilar breve | Única, adecuada | 6 | 3/3 OK | BlogPosting + Breadcrumb; canonical oficial | No consta |
| `/blog/no-puedo-mantener-la-ereccion` | no puedo mantener la erección | Resolver una dificultad situacional concreta y preparar consulta | 1.787 | Enfoque sintomático específico | Única, adecuada | 6 | 3/3 OK | BlogPosting + Breadcrumb; canonical oficial | No consta |
| `/blog/testosterona-baja-hombres-causas-sintomas` | testosterona baja en hombres | Entender síntomas, confirmación analítica y límites | 1.747 | Intención hormonal propia | Única, adecuada | 6 | 3/3 OK | BlogPosting + Breadcrumb; canonical oficial | No consta; revisar antes de cambios terapéuticos |
| `/blog/problemas-ereccion-50-anos` | problemas de erección a los 50 | Comprender factores por edad sin normalizar el síntoma | 1.695 | Segmentación por etapa vital | Única, adecuada | 7 | 3/3 OK | BlogPosting + Breadcrumb; canonical oficial | No consta |
| `/blog/como-mejorar-la-ereccion-habitos-consejos` | cómo mejorar la erección con hábitos | Identificar hábitos respaldados y límites de autocuidado | 1.749 | Diferenciada por prevención y hábitos sostenibles | Única, adecuada | 7 | 3/3 OK | BlogPosting + Breadcrumb; canonical oficial | No consta |
| `/blog/efectos-secundarios-sildenafilo` | efectos secundarios del sildenafilo | Reconocer efectos y señales que requieren atención | 1.911 | Diferenciada por farmacovigilancia y seguridad | Única, adecuada | 6 | 3/3 OK | BlogPosting + Breadcrumb; canonical oficial | No consta; revisión profesional necesaria |

## Jerarquía, legibilidad y fuentes

Todos los artículos presentan un H1 único, introducción directa, H2 temáticos y H3 solo para subdivisiones útiles. El español es natural y apropiado para España. No se encontraron introducciones o conclusiones idénticas, afirmaciones estadísticas sin fuente ni llamadas comerciales a medicamentos. Las fuentes revisadas responden y respaldan el ámbito de cada pieza; no se sustituyeron por blogs o comparadores.

## Indexabilidad y aprobación

Los nueve artículos heredados conservan su decisión previa: `index,follow`, canonical autorreferente en `https://www.saludonnet24.es` y presencia en sitemap cuando se compila como producción. Esta auditoría no equivale a revisión clínica. Los contenidos de sildenafilo/Viagra se señalan expresamente para revisión sanitaria y legal, sin cambiar silenciosamente su publicación.
