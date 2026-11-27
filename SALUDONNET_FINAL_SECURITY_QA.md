# QA final de seguridad de Saludonnet

Fecha: 24 de noviembre de 2026

## Resultado

Las remediaciones de código, esquema, dependencias y configuración pasan las comprobaciones aplicables. No se borraron pedidos existentes ni datos de clientes. Un único pedido sintético creado para QA fue identificado por su UUID exacto y eliminado al terminar; los conteos finales volvieron a los valores previos.

## Matriz de verificación

| Comprobación | Resultado | Evidencia |
|---|---|---|
| TypeScript | Aprobado | `npm run typecheck` |
| ESLint | Aprobado | `npm run lint` |
| Build de producción | Aprobado | 45 páginas generadas; TypeScript incluido |
| Tests de pedidos | Aprobado | 11/11 |
| Tests de seguridad nuevos | Aprobado | 6/6 |
| Tests de consultas | Aprobado | 6/6 |
| Tests de demo commerce | Aprobado | 4/4 |
| Integración de pedidos | Omitido | Falta `TEST_DATABASE_URL` separada; el test se negó correctamente a reutilizar otra base |
| Integración de consultas | Omitido | Falta `TEST_DATABASE_URL` separada |
| Security API smoke | Aprobado | Auth, worker secret, CSRF/CORS, validación, tamaño, métodos, privacidad y rate limit |
| Browser checkout smoke | Aprobado | Desktop/tablet/móvil, CSP compatible y cero errores Runtime/Log |
| Checkout end-to-end | Aprobado | 201 creación, 200 replay idempotente, 409 conflicto por payload alterado |
| Confirmación privada | Aprobado | Sin cookie no se expusieron email/dirección; con cookie se mostró el resumen |
| Mensaje exacto | Aprobado | “Nuestro equipo ha recibido tu pedido y se pondrá en contacto contigo para confirmarlo.” |
| AbortError | Aprobado | Navegaciones y montajes repetidos sin excepciones de navegador |
| Correo test | Aprobado | Notificación de propietario terminó en `SENT` al sink configurado |
| Referencia `SON-…` | Aprobado | Ausente en esquema actual, modelo generado, API, UI, emails y código activo |
| Migración | Aprobado en test | 5/15/7/0 filas antes y después; columna pasó de 1 a 0 |
| Dependencias | Aprobado | `npm audit`: 0 vulnerabilidades |
| Bundle cliente | Aprobado | 24 assets escaneados; 0 valores privados encontrados |
| Source maps de producción | Aprobado | Ningún `.map` bajo `.next/static` |
| Cabeceras producción | Aprobado por configuración | HSTS presente, HTTPS upgrade presente, `unsafe-eval` ausente |
| Secretos locales | Aprobado | `.env` y `.env.local` en 0600; ambos ignorados |

## Pruebas de seguridad controladas

- `/admin/orders` sin sesión: redirección a login.
- PATCH administrativos sin sesión: 401.
- Workers internos sin Bearer válido: 401.
- POST cross-site al checkout: 403 `ORIGIN_REJECTED`.
- Respuestas API: sin CORS permisivo.
- Campos `totalCents`/`status` añadidos por cliente: 400 `INVALID_CHECKOUT`.
- Producto inexistente: 409 `PRODUCT_UNAVAILABLE`.
- Content-Type incorrecto: 415.
- Cuerpo mayor del límite: 413.
- Método PUT no implementado: 405.
- Intentos de login repetidos: 429 tras activarse el límite por cuenta.
- UUID de pedido sin cookie: no reveló datos personales.
- Reenvío idéntico: mismo pedido, sin duplicado.
- Reenvío alterado con misma clave: 409 `IDEMPOTENCY_CONFLICT`.

## Datos y migración

La base usada fue explícitamente `saludonnet_test`, enlazada a `APP_ENV=test`. Conteos finales:

- Pedidos: 5
- Artículos: 15
- Trabajos de correo: 7
- Columna legacy `reference`: 0
- Estado Prisma: schema up to date

Producción no fue modificada.

## Comprobaciones con resultado no bloqueante

`npm run check:seo` recorrió las rutas, robots y sitemap, pero terminó con 60 discrepancias de contenido en las diez páginas de productos demo (patrones de título/H2 esperados por un auditor SEO antiguo). No son vulnerabilidades ni regresiones de esta remediación. No se cambiaron productos, precios ni contenido comercial para satisfacer ese script porque estaba fuera del alcance y contradecía el requisito de no modificar productos innecesariamente.

## Supuestos no verificados

- Seguridad de cuentas del proveedor, DNS, proxy/CDN, firewall y DDoS.
- Privilegios mínimos y backups del PostgreSQL gestionado.
- Historial Git remoto, porque `.git` no contiene metadata en el workspace.
- Configuración real del despliegue de producción y recepción continuada del worker programado.
- MFA administrativo, actualmente no implementado.
- CSP basada en nonce, no implementada; la CSP estática conserva `'unsafe-inline'` por compatibilidad con Next.js.

Estos puntos deben tratarse como acciones operativas, no como protecciones verificadas.

