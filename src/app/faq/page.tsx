import { metadataFor } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { PageBreadcrumb, PageStructuredData } from '@/components/page-seo';
import { BUSINESS_INFO } from '@/data/business-info';

export const metadata = metadataFor('/faq');

const faqs = [
  ['¿saludonnet ofrece consulta médica?', 'No. Encontrarás explicaciones y fuentes para entender mejor cada tema, pero las preguntas sobre síntomas, dosis o tratamientos necesitan una valoración individual.'],
  ['¿Se venden medicamentos?', 'El catálogo puede incluir productos regulados cuando la autorización, la revisión comercial y las condiciones de dispensación aplicables estén confirmadas. El checkout permanece cerrado si falta cualquier requisito.'],
  ['¿De dónde procede la información sobre medicamentos?', 'Cada guía incluye al final las referencias utilizadas, principalmente información publicada por CIMA y la AEMPS.'],
  ['¿Viagra y sildenafilo son lo mismo?', 'Viagra es una marca comercial y sildenafilo es su principio activo. También existen genéricos; comprueba en el envase el nombre completo, la concentración y el formato.'],
  ['¿Puedo combinar sildenafilo y tadalafilo?', 'No deben combinarse por decisión propia. Ambos tienen contraindicaciones e interacciones importantes, incluida la combinación con nitratos.'],
  ['¿Qué hago ante síntomas graves?', 'El dolor torácico, una pérdida repentina de visión o audición, una reacción grave o una erección prolongada y dolorosa requieren atención médica urgente.'],
  ['¿Los precios son definitivos?', 'El servidor valida el precio configurado de cada presentación y añade el envío antes de registrar el pedido. La disponibilidad y preparación se confirman por separado.'],
  ['¿Cómo puedo realizar un pedido?', 'Añade productos disponibles a la cesta, revisa la entrega y envía el checkout. Solo se registra el pedido cuando aparece la confirmación; si falta un requisito operativo, documental o legal, el checkout permanece cerrado.'],
  ['¿Qué métodos de pago están disponibles?', `Según la información facilitada por el titular, el método disponible para pedidos elegibles es el pago ${BUSINESS_INFO.ownerSupplied.paymentMethod === 'cash_on_delivery' ? 'contra reembolso' : 'acordado al confirmar el pedido'}. El pago queda pendiente al registrar el pedido y no se solicitan datos bancarios.`],
  ['¿Se puede pagar contra reembolso?', 'Sí, para pedidos elegibles y entregas confirmadas. El pago permanece pendiente hasta la entrega; registrar o cambiar el estado logístico del pedido no acredita un cobro.'],
  ['¿Dónde se realizan las entregas?', 'El titular informa de cobertura en España. La disponibilidad concreta para una dirección o código postal debe confirmarse antes de aceptar el pedido.'],
  ['¿Cuánto tarda la entrega?', 'El titular informa de un servicio de entrega de 24 horas. El plazo no es incondicional: depende de la aceptación del pedido, la elegibilidad del producto, la dirección y las condiciones de servicio, que deben confirmarse.'],
  ['¿Cómo puedo consultar el estado de mi pedido?', 'La confirmación muestra el resumen solo en la sesión del navegador que envió el pedido. Nuestro equipo se pondrá en contacto contigo para confirmar el pedido.'],
  ['¿Cómo puedo contactar con saludonnet?', 'La página de contacto reúne los canales públicos disponibles. El correo o teléfono comercial definitivo todavía debe configurarse antes de publicar el sitio.'],
  ['¿Los precios mostrados incluyen impuestos?', 'La configuración actual no documenta si los precios incluyen impuestos. Este dato debe confirmarse antes de presentar un total definitivo o formalizar un pedido.'],
] as const;

export default function FAQ() {
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) };
  return <><PageStructuredData path="/faq" label="Preguntas frecuentes"/><JsonLd data={faqSchema}/><div className="wrap editorial-page faq-page"><PageBreadcrumb label="Preguntas frecuentes"/><span className="kicker dark">PREGUNTAS FRECUENTES</span><h1>Respuestas sobre salud sexual, pedidos y entregas</h1><p className="lead">Encuentra respuestas sobre el contenido, los precios configurados y el funcionamiento comercial disponible en saludonnet.</p><div className="faq-list">{faqs.map(([q,a]) => <details name="site-faq" key={q}><summary>{q}<span aria-hidden>+</span></summary><p>{a}</p></details>)}</div></div></>;
}
