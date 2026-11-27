# Mapa de palabras clave de saludonnet

Fecha: 19 de noviembre de 2026

## Criterio y límites de datos

La clasificación se basa en relevancia temática, intención observable, contenido existente, fuentes oficiales y riesgo regulatorio. No se dispone de Google Search Console, Keyword Planner ni otra exportación de rendimiento; por tanto, no se asignan volúmenes, posiciones o dificultad inventados.

| Clúster / consulta | Intención | Relevancia | URL objetivo | Solapamiento | Adecuación del contenido | Riesgo regulatorio |
|---|---|---:|---|---|---|---|
| saludonnet | Navegacional | Alta | `/` | Ninguno | Identidad y propuesta editorial | Bajo |
| salud sexual masculina | Informacional amplia | Alta | `/salud-sexual-masculina` | Portada y blog deben enlazar, no competir | Hub completo | Medio: tema YMYL |
| problemas de erección / disfunción eréctil | Informacional / ayuda | Alta | `/problemas-de-ereccion` | Artículo de blog más breve; canonical propio y enlace al hub | Guía de causas, evaluación y opciones | Alto: no diagnosticar |
| Viagra / qué es Viagra | Informacional de medicamento | Alta | `/viagra` | `/sildenafilo` cubre el principio activo | Marca, indicación y precauciones | Alto: receta y publicidad |
| sildenafilo / sildenafil | Informacional de medicamento | Alta | `/sildenafilo` | Diferenciar de marca Viagra y comparativa | Ficha informativa basada en CIMA | Alto |
| tadalafilo / tadalafil / Cialis | Informacional de medicamento | Alta | `/tadalafilo` | Comparativa cubre diferencias | Ficha informativa basada en CIMA | Alto |
| sildenafilo vs tadalafilo / Viagra vs Cialis | Comparación informacional | Alta | `/sildenafilo-vs-tadalafilo` | Enlaza a las dos guías sin duplicarlas | Comparación de ficha técnica, no recomendación | Alto |
| seguridad medicamentos erección | Seguridad / informacional | Alta | `/bienestar-intimo` | Complementa cada guía de medicamento | Contraindicaciones y compra legal | Alto |
| comprar Viagra online / comprar sildenafilo | Transaccional | No apta | Ninguna URL transaccional | No crear landing | Responder solo con seguridad y canales legales | Crítico |
| Viagra sin receta | Transaccional de riesgo | No apta | `/bienestar-intimo` como información de seguridad | No orientar a adquisición | Explicar prescripción y riesgo | Crítico |
| disfunción eréctil y pareja | Informacional / apoyo | Media-alta | `/relaciones-de-pareja` | Artículo de blog es introductorio | Comunicación y ayuda profesional | Medio |
| preguntas sobre salud sexual masculina | Informacional | Media | `/faq` | El hub cubre conceptos; FAQ cubre límites | Respuestas breves y enlazadas | Medio |
| información sobre salud sexual | Informacional | Media | `/blog` | Evitar competir con el hub | Colección de artículos existentes | Medio |
| catálogo informativo medicamentos | Navegacional interna | Baja para SEO | `/shop` noindex | Ninguno | Referencias fotográficas no comerciales | Alto |

## Long tail asignada

| Consulta | URL | Uso recomendado |
|---|---|---|
| cuándo consultar por problemas de erección | `/problemas-de-ereccion` | Sección de evaluación y señales de consulta |
| diferencia entre Viagra y sildenafilo | `/viagra` | Sección marca frente a principio activo |
| cuánto dura el sildenafilo | `/sildenafilo` | Explicar farmacocinética sin prometer efecto individual |
| alimentos y sildenafilo | `/sildenafilo` | Absorción y comida rica en grasa según ficha técnica |
| cuánto dura el tadalafilo | `/tadalafilo` | Explicar semivida sin equipararla a erección continua |
| se pueden combinar sildenafilo y tadalafilo | `/sildenafilo-vs-tadalafilo` | Respuesta de seguridad: no por decisión propia |
| sildenafilo con nitratos | `/bienestar-intimo` | Contraindicación y derivación profesional |
| cómo hablar de disfunción eréctil en pareja | `/relaciones-de-pareja` | Comunicación sin presión ni culpa |
| medicamentos falsificados para la erección | `/bienestar-intimo` | Compra legal, AEMPS y canales autorizados |

## Reglas de canibalización

- `/salud-sexual-masculina` responde a la consulta amplia; las páginas clínicas responden a entidades y preguntas específicas.
- `/viagra` explica la marca y remite a `/sildenafilo` para el principio activo.
- `/sildenafilo-vs-tadalafilo` compara; no repite íntegramente las monografías.
- `/blog` conserva los artículos existentes y funciona como colección; no se crearon ni reescribieron artículos.
- Las variantes transaccionales de medicamentos con receta no reciben una landing comercial.

## Fuentes primarias usadas para verificar el enfoque

- CIMA/AEMPS: fichas técnicas y prospectos oficiales de sildenafilo, Viagra y Cialis/tadalafilo.
- AEMPS: medicamentos ilegales, compraventa entre particulares y condiciones de venta a distancia.
- Google Search Central: title links, canonicalización, enlaces rastreables, sitemap y datos estructurados de Organization y Breadcrumb.
