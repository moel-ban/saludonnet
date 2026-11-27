# Auditoría de seguridad de Saludonnet

Fecha: 24 de noviembre de 2026  
Alcance: aplicación Next.js, rutas API, checkout, administración, PostgreSQL/Prisma, correo, configuración, variables de entorno, dependencias y artefactos de producción.

## Resumen ejecutivo

La aplicación ya disponía de controles sólidos: precios recalculados en servidor, esquemas estrictos, consultas parametrizadas, sesiones aleatorias almacenadas como hash, comprobación exacta de origen, autorización en servidor, outbox transaccional, límites de frecuencia persistentes y acceso a pedidos vinculado a una cookie privada además del UUID.

La auditoría confirmó seis áreas corregibles. Todas las correcciones locales se implementaron y verificaron. No se afirma que el sitio sea imposible de comprometer: la seguridad de la cuenta de hosting, DNS, proxy, base de datos, copias de seguridad y entrega SMTP sigue dependiendo de infraestructura externa.

## Hallazgos confirmados

| ID | Severidad | Hallazgo | Estado |
|---|---|---|---|
| SEC-01 | Alta/Moderada | `npm audit` detectó una vulnerabilidad ReDoS alta en `effect` a través de Prisma y vulnerabilidades moderadas en `minimatch` a través de TypeScript ESLint. | Corregido con versiones transitivas compatibles; auditoría final: 0 vulnerabilidades. |
| SEC-02 | Media | El identificador `SON-…` duplicaba `Order.id`, ampliaba el modelo y aparecía en administración/correo sin aportar relación, autorización ni idempotencia. | Eliminado por completo con migración que conserva las filas. |
| SEC-03 | Media | Las cabeceras completas solo cubrían rutas sensibles y la CSP se limitaba a `frame-ancestors`. | Corregido con CSP y cabeceras globales, manteniendo `no-store` adicional en rutas sensibles. |
| SEC-04 | Media | Una URL PostgreSQL sin `sslmode` podía pasar sin exigir verificación de certificado/hostname. | Corregido: se normaliza a `verify-full`; modos inseguros o desconocidos se rechazan. |
| SEC-05 | Baja | `.env` y `.env.local` eran ignorados por Git, pero tenían permisos locales demasiado amplios. | Corregido a modo `0600`; `.env.example` permanece público y sin secretos. |
| SEC-06 | Baja | La validación de Content-Type aceptaba cualquier valor que empezara por `application/json`, por ejemplo `application/jsonp`. | Corregido: solo se acepta el media type exacto `application/json`, con parámetros opcionales. |

## Decisión sobre la referencia de pedido

`Order.id` es el identificador canónico UUID. Las relaciones `OrderItem`, `EmailOutbox` y `OrderStatusEvent`, las mutaciones administrativas, el cursor de paginación y la confirmación privada ya dependían de ese UUID. La idempotencia depende separadamente de `idempotencyKey`; la autorización del resumen depende además del hash de una cookie aleatoria y de su caducidad.

El campo `Order.reference` no participaba en ninguna relación ni comprobación de seguridad. Por tanto se eliminó del esquema, generación, modelos generados, administración, correos, consultas, CSS y pruebas. El UUID se muestra solo como ID interno en administración y en el aviso al propietario; no aparece en el recibo del cliente. El UUID de la URL de confirmación no concede acceso sin la cookie privada correspondiente.

## Controles verificados por área

### Autenticación y autorización

- La página `/admin/orders` valida la sesión en servidor y redirige sin sesión válida.
- Todos los PATCH administrativos llaman a `requireAdmin`; la autorización se vuelve a comprobar dentro de la transacción de cambio de estado.
- Las sesiones usan 32 bytes aleatorios, solo se almacena SHA-256 del token y caducan a las 8 horas.
- Las cookies son `HttpOnly`, `SameSite=Strict`, `Secure` bajo HTTPS, `Priority=High` y tienen duración limitada.
- El login reemplaza la sesión anterior, valida rol/estado del usuario y aplica límites por cliente y cuenta.
- Las contraseñas usan scrypt con sal aleatoria, coste explícito y comparación constante; también se ejecuta una derivación para usuarios inexistentes.
- No existe una ruta pública para crear administradores ni elevar privilegios.

### API, CSRF, CORS y entrada

- Se auditó cada handler bajo `src/app/api`.
- Las mutaciones de navegador exigen coincidencia exacta con `APP_ORIGIN` y rechazan contexto cross-site.
- No se emite `Access-Control-Allow-Origin`; las API permanecen same-origin.
- Los objetos Zod son estrictos y bloquean mass assignment, estados, totales o campos adicionales.
- Los cuerpos se limitan leyendo el stream, incluso si falta o se falsea Content-Length.
- Métodos no implementados reciben 405 de Next.js.
- Los errores inesperados se convierten en `SERVICE_UNAVAILABLE` sin detalles internos.
- No hay fetch basado en URL del usuario, por lo que no se confirmó una superficie SSRF.

### Checkout y privacidad de pedidos

- Productos, variantes, disponibilidad, precio unitario, subtotal, envío y total se obtienen del catálogo confiable del servidor.
- Cantidades, número de líneas y total máximo tienen límites.
- `idempotencyKey` es único; la reutilización exige mismo token, mismo hash de solicitud y acceso no caducado.
- Una carrera de unicidad vuelve a consultar y reutiliza el pedido compatible.
- El resumen exige UUID válido, hash de cookie coincidente y ventana de acceso vigente; conocer el UUID no basta.
- Los datos personales no aparecen en logs de eventos ni respuestas de error.
- El AbortError de checkout permanece corregido mediante cancelación con razón, captura explícita y guardia contra actualizaciones después del desmontaje.

### Correo

- Credenciales SMTP y destinatarios permanecen exclusivamente en servidor.
- Los destinatarios de cliente pasan por validación de email; el destinatario del propietario procede de configuración privada.
- Todo contenido de usuario se escapa antes de insertarse en HTML.
- Los asuntos no contienen entrada del usuario.
- El outbox se crea en la misma transacción que el pedido; un fallo SMTP no duplica el pedido.
- Los trabajos tienen límite de reintentos, bloqueo, recuperación conservadora `UNKNOWN` y Message-ID derivado del trabajo.
- En entornos no productivos todo envío se redirige obligatoriamente a `EMAIL_TEST_RECIPIENT`.

### Base de datos

- Prisma se usa para operaciones normales y las consultas raw usan parámetros enlazados.
- El proceso verifica que la base está enlazada al mismo `APP_ENV` antes de operar.
- Las transiciones usan actualización optimista y transacciones con autorización repetida.
- Hay restricciones únicas para idempotencia, relaciones de outbox y líneas de pedido.
- Las conexiones PostgreSQL fuerzan `sslmode=verify-full`.
- No se ejecutó reset, truncate ni eliminación de pedidos existentes.

### Secretos, bundles y archivos públicos

- `.env*` está ignorado salvo `.env.example`.
- No hay metadata Git utilizable en este workspace; no fue posible auditar historial o commits anteriores.
- El escaneo por patrones no encontró credenciales reales fuera de archivos de entorno ignorados; un match en tests corresponde a una URL ficticia.
- Se inspeccionaron 24 assets cliente de producción contra los valores privados configurados: no hubo coincidencias.
- El build de producción no emitió source maps públicos.
- No se localizaron backups, dumps, claves o configuraciones sensibles bajo `public/`.

### HTTP y navegador

- CSP global: origen propio por defecto, `object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'` y listas explícitas para scripts, estilos, imágenes, fuentes, conexiones, media y workers.
- Producción elimina `unsafe-eval`, añade `upgrade-insecure-requests` y HSTS por un año.
- Se añaden `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` y política cross-domain de Adobe.
- Administración, checkout, confirmación y API conservan `private, no-store` y `noindex, nofollow`.

## Riesgos y límites restantes

- La CSP estática necesita `'unsafe-inline'` para la hidratación actual de Next.js. Un CSP con nonce por solicitud sería más estricto, pero requeriría renderizado dinámico y una arquitectura de Proxy/nonce que debe evaluarse por rendimiento.
- No existe MFA para administración. Para un lanzamiento con mayor exposición se recomienda MFA en un proveedor de identidad o una capa de acceso del hosting.
- No fue posible verificar privilegios mínimos del rol PostgreSQL, cifrado/retención de backups, firewall, protección DDoS, seguridad de la cuenta del proveedor o DNS.
- `TRUSTED_CLIENT_IP_HEADER` solo debe configurarse si el proxy sobrescribe la cabecera y bloquea acceso directo; una configuración incorrecta permitiría falsear identidad de rate-limit.
- HSTS para subdominios no se habilitó porque no se pudo verificar que todos soporten HTTPS. Puede añadirse tras inventariarlos.
- `npm audit` es una instantánea y debe repetirse en CI.
- Los tests de integración que requieren `TEST_DATABASE_URL` separado quedaron omitidos por no existir esa variable; el flujo equivalente de pedidos se verificó contra la base aislada `saludonnet_test` mediante API real.
- El historial Git no estaba disponible. Si estas credenciales existieron alguna vez en un repositorio remoto, deben rotarse aunque el árbol actual esté limpio.

## Acciones externas del propietario

1. Aplicar `npm run db:migrate` en producción después de snapshot/backup y dentro de una ventana controlada.
2. Confirmar `APP_ENV=production`, `APP_ORIGIN` HTTPS y bloqueo de acceso directo detrás del proxy.
3. Revisar permisos mínimos de PostgreSQL, backups cifrados, retención y restauración.
4. Rotar secretos si pudieron aparecer en un historial Git externo no disponible aquí.
5. Configurar MFA o acceso administrativo adicional antes de una exposición de alto riesgo.
6. Mantener worker de outbox, monitorización de estados `FAILED/UNKNOWN` y alertas operativas.

