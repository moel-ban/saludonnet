export const approvedEducationalKeywords = [
  'salud sexual masculina',
  'qué es la disfunción eréctil',
  'causas de la disfunción eréctil',
  'cuándo consultar al urólogo',
  'salud cardiovascular masculina',
  'efectos secundarios de medicamentos',
  'cómo verificar un medicamento en CIMA',
  'farmacia online autorizada España',
] as const;

export type ApprovedEducationalKeyword = (typeof approvedEducationalKeywords)[number];

export type SeoRouteRecord = {
  path: string;
  title: string;
  description: string;
  subject: string;
  indexable: boolean;
  schema: 'WebSite' | 'MedicalWebPage' | 'Article' | 'CollectionPage' | 'WebPage';
  approvedKeyword?: ApprovedEducationalKeyword;
};

export const seoRoutes: SeoRouteRecord[] = [
  { path: '/', title: 'Saludonnet | Salud sexual masculina y disfunción eréctil', description: 'Información sobre salud sexual masculina, medicamentos y tratamientos para la disfunción eréctil, precios en farmacia y uso seguro en España.', subject: 'saludonnet', indexable: true, schema: 'WebSite' },
  { path: '/salud-sexual-masculina', title: 'Salud sexual masculina: consulta y recursos | saludonnet', description: 'Información sobre salud sexual masculina, bienestar sexual masculino, deseo, libido, vitalidad y cambios que requieren una valoración profesional.', subject: 'salud sexual masculina', approvedKeyword: 'salud sexual masculina', indexable: true, schema: 'MedicalWebPage' },
  { path: '/problemas-de-ereccion', title: 'Disfunción eréctil: tratamiento y evaluación | saludonnet', description: 'Información sobre disfunción eréctil o impotencia masculina: causas, evaluación, tratamientos disponibles en España y factores que influyen en el precio.', subject: 'disfunción eréctil', approvedKeyword: 'qué es la disfunción eréctil', indexable: true, schema: 'MedicalWebPage' },
  { path: '/guias/causas-de-la-disfuncion-erectil', title: 'Causas de la disfunción eréctil: información y preguntas frecuentes | saludonnet', description: 'Resumen de las causas de la disfunción eréctil, los factores que pueden coincidir y la utilidad de una evaluación profesional.', subject: 'causas de la disfunción eréctil', approvedKeyword: 'causas de la disfunción eréctil', indexable: true, schema: 'Article' },
  { path: '/guias/cuando-consultar-al-urologo', title: 'Cuándo consultar al urólogo: información y preguntas frecuentes | saludonnet', description: 'Orientación general sobre cuándo consultar al urólogo por cambios persistentes en la salud sexual y cómo preparar la valoración.', subject: 'cuándo consultar al urólogo', approvedKeyword: 'cuándo consultar al urólogo', indexable: true, schema: 'Article' },
  { path: '/guias/salud-cardiovascular-masculina', title: 'Salud cardiovascular masculina: información y preguntas frecuentes | saludonnet', description: 'Información general sobre salud cardiovascular masculina, circulación, factores de riesgo y el valor de las revisiones profesionales.', subject: 'salud cardiovascular masculina', approvedKeyword: 'salud cardiovascular masculina', indexable: true, schema: 'Article' },
  { path: '/guias/efectos-secundarios-de-medicamentos', title: 'Efectos secundarios de medicamentos: información y preguntas frecuentes | saludonnet', description: 'Qué son los efectos secundarios de medicamentos, dónde consultar información oficial y qué hacer ante una posible reacción adversa.', subject: 'efectos secundarios de medicamentos', approvedKeyword: 'efectos secundarios de medicamentos', indexable: true, schema: 'Article' },
  { path: '/guias/como-verificar-un-medicamento-en-cima', title: 'Cómo verificar un medicamento en CIMA: información y preguntas frecuentes | saludonnet', description: 'Pasos para buscar un medicamento en CIMA y revisar su nombre, principio activo, presentación, prospecto y ficha técnica oficial.', subject: 'cómo verificar un medicamento en CIMA', approvedKeyword: 'cómo verificar un medicamento en CIMA', indexable: true, schema: 'Article' },
  { path: '/guias/farmacia-online-autorizada-espana', title: 'Farmacia online autorizada España: información y preguntas frecuentes | saludonnet', description: 'Información para comprobar una farmacia online autorizada en España mediante el logotipo común europeo y los listados oficiales.', subject: 'farmacia online autorizada España', approvedKeyword: 'farmacia online autorizada España', indexable: true, schema: 'Article' },
  { path: '/viagra', title: 'Viagra precio en España: receta y seguridad | saludonnet', description: 'Información sobre Viagra precio en España: receta médica, presentaciones, factores que influyen en el precio y precauciones frente a la disfunción eréctil.', subject: 'Viagra en España', indexable: true, schema: 'MedicalWebPage' },
  { path: '/sildenafilo', title: 'Sildenafilo precio en farmacia: seguridad | saludonnet', description: 'Información sobre Sildenafilo precio en farmacia: principio activo, genéricos, presentaciones, receta médica y precauciones frente a la disfunción eréctil.', subject: 'sildenafilo en España', indexable: true, schema: 'MedicalWebPage' },
  { path: '/tadalafilo', title: 'Tadalafilo precio en farmacia: seguridad | saludonnet', description: 'Información sobre Tadalafilo precio en farmacia: duración, receta médica, contraindicaciones y precauciones para tratar la disfunción eréctil.', subject: 'tadalafilo', indexable: true, schema: 'MedicalWebPage' },
  { path: '/sildenafilo-vs-tadalafilo', title: 'Diferencias entre sildenafilo y tadalafilo | saludonnet', description: 'Información sobre las diferencias entre sildenafilo y tadalafilo: inicio, duración, alimentos, seguridad y contexto de precios con receta médica.', subject: 'Viagra o Cialis', indexable: true, schema: 'MedicalWebPage' },
  { path: '/bienestar-intimo', title: 'Seguridad de los tratamientos para la erección | saludonnet', description: 'Información práctica sobre interacciones, contraindicaciones, combinaciones que deben evitarse y señales de alarma.', subject: 'seguridad de los tratamientos', indexable: true, schema: 'MedicalWebPage' },
  { path: '/relaciones-de-pareja', title: 'Disfunción eréctil y relaciones de pareja | saludonnet', description: 'Orientación general para hablar sobre dificultades de erección, reducir la presión y buscar ayuda profesional en pareja.', subject: 'salud sexual y relaciones de pareja', indexable: true, schema: 'MedicalWebPage' },
  { path: '/blog', title: 'Artículos sobre salud sexual y bienestar | saludonnet', description: 'Artículos de saludonnet sobre salud sexual masculina, bienestar, prevención y cuándo solicitar una valoración profesional.', subject: 'artículos de salud sexual y bienestar', indexable: true, schema: 'CollectionPage' },
  { path: '/about', title: 'Sobre saludonnet y su enfoque editorial | saludonnet', description: 'Conoce el propósito, los límites editoriales y el enfoque responsable de saludonnet para informar sobre salud sexual masculina.', subject: 'saludonnet', indexable: true, schema: 'WebPage' },
  { path: '/faq', title: 'Preguntas frecuentes sobre salud y pedidos | saludonnet', description: 'Respuestas sobre salud, precios configurados, pedidos, pago contra reembolso, entregas y funcionamiento del checkout de saludonnet.', subject: 'preguntas frecuentes', indexable: true, schema: 'WebPage' },
  { path: '/contact', title: 'Contacto | saludonnet', description: 'Contacta con saludonnet para consultas generales sobre el sitio, sus fuentes y el catálogo. No se ofrece atención médica.', subject: 'contacto', indexable: true, schema: 'WebPage' },
  { path: '/shop', title: 'Catálogo: información y características | saludonnet', description: 'Explora el catálogo de saludonnet por categoría, nombre o presentación y consulta información verificable de cada referencia.', subject: 'catálogo', indexable: false, schema: 'CollectionPage' },
  { path: '/age-policy', title: 'Acceso para adultos | saludonnet', description: 'Información de acceso a contenidos de salud sexual dirigidos a personas adultas.', subject: 'acceso para adultos', indexable: false, schema: 'WebPage' },
  { path: '/privacy', title: 'Privacidad | saludonnet', description: 'Conoce qué datos usa saludonnet para registrar y gestionar un pedido, cómo se protege el acceso y cómo ejercer tus derechos.', subject: 'privacidad', indexable: false, schema: 'WebPage' },
  { path: '/terms', title: 'Términos y condiciones | saludonnet', description: 'Condiciones del catálogo de parafarmacia, el registro de pedidos, los precios validados y el pago contra reembolso.', subject: 'términos', indexable: false, schema: 'WebPage' },
  { path: '/shipping', title: 'Envíos y devoluciones | saludonnet', description: 'Información sobre la cobertura en España, el servicio de 24 horas comunicado por el titular y las condiciones pendientes de confirmación.', subject: 'envíos', indexable: false, schema: 'WebPage' },
  { path: '/cart', title: 'Cesta | saludonnet', description: 'Revisa los productos, presentaciones y precios configurados antes de continuar a la revisión de entrega.', subject: 'cesta', indexable: false, schema: 'WebPage' },
  { path: '/checkout', title: 'Checkout | saludonnet', description: 'Revisa los datos de entrega y registra un pedido de parafarmacia con pago pendiente contra reembolso.', subject: 'checkout', indexable: false, schema: 'WebPage' },
  { path: '/order-confirmation', title: 'Confirmación | saludonnet', description: 'Consulta de forma privada el resumen del pedido registrado y sus datos de entrega.', subject: 'confirmación', indexable: false, schema: 'WebPage' },
];

export const approvedKeywordMap = approvedEducationalKeywords.map(keyword => {
  const route = seoRoutes.find(item => item.approvedKeyword === keyword);
  if (!route) throw new Error(`No existe una ruta para la palabra clave aprobada: ${keyword}`);
  return { keyword, path: route.path };
});

export function seoRoute(path: string) {
  const route = seoRoutes.find(item => item.path === path);
  if (!route) throw new Error(`No existe configuración SEO para ${path}`);
  return route;
}
