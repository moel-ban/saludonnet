# Informe de originalidad, similitud y canibalización

Fecha: 2026-11-26.

## Metodología

Se extrajeron introducciones, párrafos, subsecciones, FAQ y conclusiones de los nueve artículos fuente. Se normalizaron minúsculas, diacríticos, puntuación y espacios. Se realizaron:

1. comparación exacta de los 329 párrafos normalizados;
2. comparación cruzada mediante conjuntos de 5-gramas y similitud de Jaccard;
3. comparación de headings y preguntas FAQ normalizadas;
4. revisión editorial de intención frente a `/viagra`, `/sildenafilo`, `/problemas-de-ereccion`, `/salud-sexual-masculina` y `/relaciones-de-pareja`.

Esta metodología detecta repetición dentro del corpus. No demuestra originalidad absoluta en toda Internet y no se presenta como tal.

La medición previa cubrió 329 párrafos de los nueve artículos existentes. La repetición final, después de incorporar el borrador, cubrió 379 párrafos de diez artículos y mantuvo los mismos resultados: 0 grupos exactos y 1 par parcial por encima de 0,18.

## Hallazgos reales

- Párrafos exactos duplicados: **0**.
- Pares de párrafos entre artículos con Jaccard de 5-gramas ≥ 0,18: **1**.
- Coincidencia más alta: **0,370**, entre las FAQ sobre atención urgente de `/blog/sildenafilo-que-es-como-funciona` y `/blog/efectos-secundarios-sildenafilo`. La superposición es necesaria por seguridad; las respuestas no son idénticas y cada página mantiene una intención distinta.
- Introducciones repetidas: **0**.
- Conclusiones repetidas: **0**.
- Respuestas FAQ idénticas: **0**.
- Headings repetidos entre artículos: “¿Qué es el sildenafilo?”, “¿Para qué se utiliza?”, “Posibles efectos secundarios” y “¿Cuándo consultar?”. Son encabezados descriptivos previsibles; el contenido bajo ellos y la intención de cada URL son diferentes.

## Mapa de diferenciación

| Clúster | Página principal | Papel de las páginas relacionadas | Riesgo residual |
| --- | --- | --- | --- |
| Disfunción eréctil | `/problemas-de-ereccion` como pilar breve | artículo largo de evaluación; síntoma “mantener”; edad 50; hábitos | Bajo si se conservan metadata y anchors diferenciados |
| Sildenafilo | `/sildenafilo` como recurso general | mecanismo/uso general y efectos adversos/farmacovigilancia | Medio por cercanía temática; intención diferenciada |
| Viagra | `/viagra` como pilar de entidad | artículo marca vs. principio activo y opciones | Medio; no crear otra guía de marca |
| Salud sexual masculina | `/salud-sexual-masculina` como pilar | artículo sobre deseo/erección/eyaculación; nuevo borrador sobre pareja/ansiedad | Bajo con el nuevo enfoque específico |
| Pareja | `/relaciones-de-pareja` como resumen | nuevo borrador profundo sobre círculo de presión, comunicación y consulta | Bajo; el borrador enlaza al resumen y no está indexado |

## Decisión editorial

No se reescribieron los nueve artículos porque no había duplicación material. El título general inicialmente propuesto para el décimo artículo se descartó por solapar la guía de salud sexual y los pilares. Se eligió la intención específica “afrontar problemas de erección en pareja sin presión ni ansiedad”.
