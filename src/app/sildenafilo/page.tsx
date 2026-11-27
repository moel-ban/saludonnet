import { TopicPage } from '@/components/topic-page';
import { metadataFor } from '@/lib/seo';

export const metadata = metadataFor('/sildenafilo');

export default function SildenafiloPage() {
  return <TopicPage
    path="/sildenafilo"
    eyebrow="PRINCIPIO ACTIVO"
    title="Sildenafilo precio en farmacia: seguridad y uso"
    lead="El sildenafilo se utiliza para tratar la disfunción eréctil. Esta guía explica cómo actúa el citrato de sildenafilo, qué distingue a un medicamento genérico, qué condiciona su precio en España y cuáles son sus principales precauciones."
    image="/images/people/hombre-reflexion-salud-sexual.webp"
    imageAlt="Hombre adulto reflexionando sobre su salud"
    sections={[
       { heading: 'Citrato de sildenafilo: qué es y cómo funciona', paragraphs: ['El sildenafilo es un inhibidor de la PDE5. En los comprimidos puede presentarse como citrato de sildenafilo y ayuda a relajar los vasos sanguíneos del pene, facilitando la entrada de sangre cuando existe estimulación sexual.', 'No aumenta el deseo ni produce una erección por sí solo. Si las dificultades se repiten, conviene revisar posibles causas físicas, emocionales o relacionadas con otros medicamentos.'] },
      { heading: 'Cuándo actúa y cómo influye la comida', paragraphs: ['Suele empezar a actuar entre 30 y 60 minutos. En estudios del medicamento, a las 4–5 horas todavía podía facilitar una erección con estimulación sexual; el tiempo real varía entre personas.', 'Se administra por vía oral. Una comida abundante o rica en grasa puede retrasar el inicio del efecto. Si no funciona como esperabas, no repitas la toma ni lo mezcles con otro tratamiento.'] },
       { heading: 'Tratamientos para la disfunción eréctil: presentaciones', paragraphs: ['Sildenafilo es el principio activo y puede comercializarse en distintos medicamentos autorizados. Un sildenafilo genérico debe cumplir los requisitos aplicables de calidad, seguridad y eficacia, aunque el nombre, el fabricante, los excipientes, el formato o el aspecto puedan diferir de la marca de referencia.', 'En España existen presentaciones con diferentes concentraciones, entre ellas sildenafilo 50 mg y sildenafilo 100 mg. La concentración no permite elegir una dosis por cuenta propia: el medicamento requiere receta y la presentación adecuada depende de la valoración profesional.'] },
      { heading: 'Precio del sildenafilo genérico en España', paragraphs: ['El precio del sildenafilo en España depende del medicamento autorizado, la concentración, el número de comprimidos y las condiciones vigentes. Por eso, las consultas sobre sildenafilo 50 mg y su precio o sildenafilo 100 mg y su precio deben referirse siempre a una presentación exacta.', 'Para conocer el precio del sildenafilo genérico en España, consulta una oficina de farmacia con los datos de la presentación prescrita.'] },
      { heading: 'Interacciones y contraindicaciones', paragraphs: ['No debe combinarse con nitratos, donantes de óxido nítrico ni riociguat: la tensión arterial podría bajar de forma peligrosa. También puede interactuar con algunos tratamientos para la tensión arterial, el VIH o determinadas infecciones.', 'Tampoco es adecuado en algunas enfermedades graves de corazón o hígado, con tensión baja, tras ciertos problemas cardiovasculares recientes o con determinados antecedentes oculares. Beber mucho alcohol puede dificultar temporalmente la erección.'] },
      { heading: 'Efectos frecuentes y señales de alarma', paragraphs: ['Los efectos más habituales incluyen dolor de cabeza, rubor, indigestión, congestión nasal, mareo y cambios visuales como visión borrosa o alteración del color.', 'Busca ayuda urgente si aparece dolor torácico, una reacción alérgica grave, pérdida repentina de visión o audición o una erección dolorosa que dure más de cuatro horas. No uses nitratos para tratar el dolor torácico después de tomar sildenafilo.'] },
      { heading: 'Conservación', paragraphs: ['Mantén el medicamento fuera de la vista y del alcance de los niños y no lo utilices después de la fecha de caducidad.', 'Las condiciones pueden variar según la marca. Sildenafilo Normon no necesita condiciones especiales de conservación; revisa las indicaciones de tu presentación.'] },
    ]}
    sources={[
      { label: 'CIMA (AEMPS): ficha técnica de sildenafilo', href: 'https://cima.aemps.es/cima/dochtml/ft/72232/FT_72232.html' },
      { label: 'AEMPS: riesgos de la compraventa entre particulares', href: 'https://www.aemps.gob.es/informa/icm_mi_02-2016-compraventa-particulares/' },
    ]}
    relatedLinks={[
      { label: 'Viagra', href: '/viagra', description: 'Qué relación existe entre la marca y el principio activo.' },
      { label: 'Sildenafilo frente a tadalafilo', href: '/sildenafilo-vs-tadalafilo', description: 'Diferencias de inicio, duración, alimentos y efectos.' },
      { label: 'Tadalafilo', href: '/tadalafilo', description: 'Indicación, farmacología y precauciones.' },
    ]}
    faqs={[
      { question: '¿Cómo funciona el sildenafilo?', answer: 'Inhibe la PDE5 y favorece la vía vascular de la erección cuando ya existe estimulación sexual. No aumenta el deseo ni produce una erección automática.' },
      { question: '¿Sildenafilo genérico y Viagra son lo mismo?', answer: 'Comparten el principio activo, pero Viagra es una marca y los genéricos son medicamentos autorizados con su propia presentación. Pueden variar el fabricante, los excipientes y el formato.' },
      { question: '¿Cuál es el precio del sildenafilo 50 mg o 100 mg en España?', answer: 'No hay una cifra única: depende del medicamento, el formato y las condiciones vigentes. Una oficina de farmacia puede confirmar el importe de la presentación exacta incluida en la receta.' },
    ]}
  />;
}
