# Remediación de seguridad de Saludonnet

Fecha: 24 de noviembre de 2026

## Cambios implementados

### Eliminación definitiva de `SON-…`

- Se eliminó `Order.reference` de Prisma.
- Se eliminó la generación basada en UUID transformado.
- Se eliminaron todas las lecturas y renderizados en administración y correo.
- El propietario recibe `Order.id` como ID interno; el cliente no recibe ningún identificador.
- Se regeneró Prisma y se comprobó que el modelo `Order` generado ya no contiene `reference`.

Migración: `prisma/migrations/20261125013000_remove_order_reference/migration.sql`.

La migración elimina primero la restricción única y después solo la columna redundante. No altera `Order.id`, claves foráneas, pedidos, artículos, estados ni outbox. En `saludonnet_test`:

| Métrica | Antes | Después |
|---|---:|---:|
| Pedidos | 5 | 5 |
| Artículos | 15 | 15 |
| Trabajos de correo | 7 | 7 |
| Eventos de estado | 0 | 0 |
| Columnas `Order.reference` | 1 | 0 |

La migración se aplicó únicamente a la base aislada de test. Producción requiere el procedimiento externo descrito al final.

### Dependencias

- Se añadió override compatible `effect@3.22.1` para Prisma 7.10.1.
- TypeScript ESLint se actualizó de 8.72.2 a 8.74.0 dentro del rango declarado por `eslint-config-next`.
- `minimatch` vulnerable pasó a 11.0.9 en la rama afectada.
- `npm audit` final: 0 vulnerabilidades conocidas.
- No se usó `--force`, no se degradó Prisma y no se aplicaron saltos mayores de dependencias de runtime.

### HTTP, cookies y navegador

- Se añadió una CSP global compatible con la aplicación actual.
- Se añadieron HSTS y `upgrade-insecure-requests` solo cuando `APP_ENV=production`.
- Se añadieron políticas contra clickjacking, MIME sniffing, referrer leakage y acceso a cámara, micrófono, geolocalización, pagos y USB.
- Las rutas sensibles siguen usando `private, no-store`.
- Las cookies de sesión ahora declaran prioridad alta, además de HttpOnly, SameSite Strict, Secure bajo HTTPS y duración limitada.

### API y base de datos

- Content-Type se valida como media type exacto.
- PostgreSQL fuerza verificación completa de certificado y hostname aunque falte `sslmode`.
- Modos SSL inseguros o desconocidos se rechazan.
- Los IDs de confirmación se validan como UUID antes de consultar PostgreSQL.

### Secretos locales

- `.env` y `.env.local` se cambiaron a permisos `0600`.
- `.env.example` continúa en `0644` y no contiene valores privados.
- No se modificaron destinatarios ni credenciales SMTP.

### Pruebas nuevas

- `tests/security.test.ts`: origen/CSRF, cookies, comparación de secretos, media type, tamaño de cuerpo, errores genéricos, mass assignment, totales manipulados, cantidades/países y cabeceras.
- `scripts/security-smoke.mjs`: autorización administrativa, workers internos, CORS/CSRF, checkout manipulado, producto desconocido, tamaño, método, confirmación privada y brute-force.
- Scripts npm: `test:security` y `test:security-api`.

## Archivos modificados por esta auditoría/remediación

- `.env` (solo permisos 0600)
- `.env.local` (solo permisos 0600)
- `README.md`
- `next.config.ts`
- `package.json`
- `package-lock.json`
- `prisma/schema.prisma`
- `prisma/migrations/20261125013000_remove_order_reference/migration.sql`
- `src/app/admin/orders/page.tsx`
- `src/app/globals.css`
- `src/app/privacy/page.tsx`
- `src/lib/server/auth.ts`
- `src/lib/server/db.ts`
- `src/lib/server/email.ts`
- `src/lib/server/orders.ts`
- `src/lib/server/security.ts`
- `scripts/security-smoke.mjs`
- `tests/orders.test.ts`
- `tests/security.test.ts`
- `SALUDONNET_SECURITY_AUDIT.md`
- `SALUDONNET_SECURITY_REMEDIATION.md`
- `SALUDONNET_FINAL_SECURITY_QA.md`

Cambios previos preservados y verificados durante esta ejecución:

- `src/app/checkout/page.tsx`
- `src/app/order-confirmation/page.tsx`
- `src/app/api/checkout/route.ts`
- `src/app/faq/page.tsx`
- `src/app/terms/page.tsx`
- `src/data/seo-routes.ts`

## Procedimiento de producción pendiente

1. Crear y verificar snapshot/backup de PostgreSQL.
2. Comprobar que el despliegue usa la base y `APP_ENV` correctos.
3. Ejecutar `npm run db:migrate` una sola vez.
4. Confirmar que el conteo de `Order`, `OrderItem`, `EmailOutbox` y `OrderStatusEvent` no cambia.
5. Desplegar el código que ya no selecciona `reference` inmediatamente después de la migración.
6. Ejecutar un pedido sintético autorizado y verificar administración/outbox.

No se debe ejecutar `prisma migrate reset`, `db push --force-reset`, truncate ni eliminación masiva.

