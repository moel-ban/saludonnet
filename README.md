# saludonnet

Sitio de parafarmacia construido con Next.js App Router, React, TypeScript, Prisma y PostgreSQL. La experiencia está en español y el flujo comprable admite exclusivamente cosmética, complementos alimenticios, higiene y ortopedia menor revisados de forma manual.

> **Catálogo configurado.** El proyecto incluye las trece referencias del catálogo Meravia Farma con sus imágenes, presentaciones, precios y metadatos principales. El checkout permanece protegido por configuración: solo se activa cuando se completan la revisión comercial y regulatoria, la migración, las credenciales y las comprobaciones de producción.

## Desarrollo local

Requisitos: Node.js 22.12 o posterior y npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre `http://localhost:3000`. Comprobaciones disponibles:

```bash
npm run typecheck
npm run lint
npm run check:seo
npm run test:orders
npm run build
```

En `npm run dev`, las trece referencias P1–P13 disponen de precios fijos de demostración y de un flujo local de cesta. Este modo depende de la compilación de desarrollo y de un host loopback; no procesa pagos ni envía correos. El checkout real requiere la configuración operativa y regulatoria completa descrita en `.env.example`.

Para probar específicamente el flujo local, inicia `npm run dev` y, en otra terminal, ejecuta:

```bash
npm run test:demo-commerce
npm run test:demo-browser -- http://127.0.0.1:3000
```

## Pedidos, PostgreSQL y administración

El checkout vuelve a calcular todos los importes en el servidor desde la lista positiva de `src/data/products.ts`, almacena importes enteros en céntimos y registra pedido, líneas y dos notificaciones de outbox en una transacción. El pago queda siempre en `PENDING` y la modalidad configurada es contra reembolso; cambiar el estado logístico nunca acredita un cobro.

Para preparar un entorno nuevo:

1. Copia `.env.example` a un archivo local no versionado y usa una base distinta para cada entorno.
2. Configura `DATABASE_URL` con la URL agrupada para la aplicación y `DIRECT_DATABASE_URL` con la conexión directa para Prisma Migrate.
3. Ejecuta `npm run db:migrate`. En producción este paso debe ser deliberado; la aplicación no ejecuta migraciones automáticamente.
4. Define temporalmente `ADMIN_BOOTSTRAP_EMAIL`, `ADMIN_BOOTSTRAP_PASSWORD` y `SETUP_CONFIRM_ENV` con el mismo valor que `APP_ENV`; ejecuta `npm run db:setup` una sola vez y elimina esas credenciales del entorno.
5. Configura SMTP, secretos aleatorios de al menos 32 caracteres y un `CHECKOUT_POLICY_VERSION` identificable.
6. Revisa cada producto permitido y su presentación. Solo entonces establece `COMMERCE_REVIEWED=true` y `ORDERING_ENABLED=true`.

El panel protegido está en `/admin/orders`. Los estados admitidos son `NEW → CONFIRMED → SHIPPED → COMPLETED`, con cancelación controlada desde `NEW` o `CONFIRMED`. Las sesiones se almacenan como hashes y las rutas vuelven a comprobar autorización en el servidor.

El outbox se intenta después de confirmar la transacción. Además debe programarse una llamada `POST /api/internal/email-outbox` con `Authorization: Bearer $EMAIL_WORKER_SECRET`; así se procesan reintentos pendientes aunque el intento posterior a la respuesta no se ejecute. En desarrollo y preview todos los mensajes se redirigen obligatoriamente a `EMAIL_TEST_RECIPIENT`.

Las pruebas de integración son opt-in y rechazan cualquier entorno distinto de `APP_ENV=test`. Prepara y migra una base aislada, define `TEST_DATABASE_URL`, y ejecuta:

```bash
APP_ENV=test RUN_ORDER_INTEGRATION_TESTS=true npm run test:orders:integration
```

## Solicitudes generales de información

El formulario de `/contact` es independiente del checkout y solo admite nombre, correo electrónico, teléfono opcional y consentimiento de privacidad. No admite mensajes libres, productos, cantidades, recetas ni datos médicos. La solicitud y sus dos trabajos de notificación se guardan de forma atómica en PostgreSQL antes de intentar cualquier envío por SMTP.

Las 25 solicitudes más recientes aparecen en la sección protegida «Solicitudes de consulta» de `/admin/orders`. Un administrador puede avanzar manualmente los estados `NEW`, `CONTACTED`, `APPOINTMENT_PENDING`, `APPOINTMENT_SCHEDULED` y `CLOSED`; cada cambio se valida de forma optimista y queda registrado con el administrador responsable. El estado programado solo debe seleccionarse después de coordinar realmente la cita.

Después de aplicar las migraciones, define `CONSULTATION_PRIVACY_VERSION` y activa `CONSULTATION_REQUESTS_ENABLED=true`. Para notificar al negocio, configura una dirección verificada en `CONSULTATION_OWNER_EMAIL` y marca `CONSULTATION_OWNER_EMAIL_VERIFIED=true`; el recibo al visitante utiliza la misma infraestructura SMTP de Hostinger. `EMAIL_DELIVERY_ENABLED` controla los envíos y, fuera de producción, todos se redirigen obligatoriamente a `EMAIL_TEST_RECIPIENT`.

Programa también una llamada autenticada `POST /api/internal/consultation-outbox` con `Authorization: Bearer $EMAIL_WORKER_SECRET`. Un fallo de correo deja intacta la solicitud guardada y permite el reintento mediante el outbox. Las pruebas de integración requieren una base aislada y SMTP simulado:

```bash
APP_ENV=test RUN_CONSULTATION_INTEGRATION_TESTS=true npm run test:consultations:integration
```

## Rutas principales

- `/` — portada informativa y acceso al clúster de salud sexual masculina.
- `/salud-sexual-masculina` — guía principal.
- `/problemas-de-ereccion`, `/viagra`, `/sildenafilo`, `/tadalafilo` y `/sildenafilo-vs-tadalafilo` — guías con fuentes oficiales.
- `/shop` — catálogo de trece referencias con imagen, presentación y precio; la compra depende de las banderas de habilitación del entorno.
- `/shop/[slug]` — ficha dinámica no indexable de cada borrador.
- `/carrito` — cesta persistida en `localStorage`; `/cart` se conserva como ruta compatible.
- `/checkout` — registro seguro de pedidos; permanece deshabilitado hasta cumplir toda la configuración y disponer de productos permitidos revisados.
- `/order-confirmation` — resumen privado vinculado a la sesión de checkout; el UUID de la URL no concede acceso sin la cookie privada correspondiente.
- `/admin/orders` — pedidos y transiciones de estado para administradores autenticados.
- `/blog` — contenido editorial separado de la compra.
- `/about`, `/faq`, `/contact`, `/shipping`, `/privacy`, `/terms` y `/age-policy` — información de marca, ayuda y borradores legales.

## Añadir productos reales

1. Guarda fotografías propias o con licencia comercial en `public/images/products/`.
2. Lee [`public/images/products/README.md`](./public/images/products/README.md).
3. Añade o actualiza los datos verificados en `src/data/products.ts`.
4. Configura `commerce` y `published: true` únicamente cuando nombre, descripción, precio, categoría, disponibilidad, imágenes, autorización y textos legales sean correctos.

Si una imagen falta o no carga, la interfaz muestra «Imagen próximamente». No se incluyen productos, precios, testimonios ni fotografías de producto inventados.

## Antes de lanzar

- Sustituye el correo y la URL provisional en `src/lib/store.ts`.
- Define impuestos, envíos, devoluciones, inventario y atención al cliente reales.
- Verifica la base PostgreSQL, el pool de conexiones, el worker del outbox y la entregabilidad SMTP de Hostinger.
- Mantén el pago como pendiente mientras no exista confirmación verificable de un proveedor de pago; actualmente solo se admite contra reembolso.
- Revisa identidad empresarial, consumo, privacidad, cookies, accesibilidad, etiquetado, seguridad de producto y restricciones para España y la Unión Europea.
- Revisa especialmente cualquier producto sanitario, medicamento o afirmación relacionada con la salud.
- Sustituye los borradores legales con asesoramiento adecuado.
- Configura un origen HTTPS verificado en `NEXT_PUBLIC_SITE_URL` solo cuando el sitio esté listo y aprobado. El código mantiene los entornos locales en `noindex` y sin canonical ni URLs de sitemap.

La interfaz no muestra un modal de edad. Antes del lanzamiento debe revisarse jurídicamente si la oferta real requiere una verificación de edad adicional y qué mecanismo sería adecuado. No se han añadido analíticas ni servicios externos.

## Variables privadas requeridas

Consulta `.env.example` para el listado completo. Nunca expongas `DATABASE_URL`, `DIRECT_DATABASE_URL`, credenciales SMTP, contraseñas de bootstrap, `ORDER_SECURITY_SECRET` ni `EMAIL_WORKER_SECRET` con el prefijo `NEXT_PUBLIC_`, en logs o en el repositorio.
