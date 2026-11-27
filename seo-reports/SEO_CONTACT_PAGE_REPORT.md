# Informe SEO de `/contact`

Fecha: 2026-11-26.

## Estado final

- Title: `Contacto | saludonnet`.
- H1: `Contacta con saludonnet`.
- Description: `Contacta con saludonnet para consultas generales sobre el sitio, sus fuentes y el catálogo. No se ofrece atención médica.`
- Canonical de producción local: `https://www.saludonnet24.es/contact`.
- Open Graph y `WebPage`/breadcrumb: derivados de la configuración SEO existente.
- Enlaces internos añadidos: `/faq` y `/about`.

## Corrección de precisión

La versión previa prometía una “consulta médica”, coordinación con un profesional y siguientes pasos clínicos no verificados. Se sustituyó exclusivamente el copy visible por una solicitud general de información. El formulario mantiene campos, consentimiento, validación, endpoint, idempotencia, estados y lógica de envío; solo se ajustaron su etiqueta accesible, CTA y confirmación para que no prometan atención clínica.

No se inventaron correo, teléfono, dirección, horario ni personal médico. La advertencia de no enviar datos de salud permanece visible y se conserva el 112 para emergencias en España.

## Pruebas

- Render y canonical: PASSED en build productivo local.
- Formulario listo/no disponible coherente con API: PASSED.
- Accesibilidad básica y ausencia de overflow a 390 px: PASSED.
- Envío real de correo: SKIPPED; no se realizaron comunicaciones externas.
