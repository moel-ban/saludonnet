import { TopicPage } from '@/components/topic-page';
import { metadataFor } from '@/lib/seo';

export const metadata = metadataFor('/viagra');

export default function ViagraPage() {
  return <TopicPage
    path="/viagra"
    eyebrow="MARCA Y PRINCIPIO ACTIVO"
    title="Viagra precio en España: receta y precauciones"
    lead="Viagra es una marca de sildenafilo utilizada para tratar la disfunción eréctil. Esta guía explica su funcionamiento, las presentaciones autorizadas, la receta médica, los factores que influyen en el precio de Viagra en España y sus principales precauciones."
    image="/images/editorial/informacion-salud-tablet.webp"
    imageAlt="Persona adulta consultando información de salud en una tableta"
    sections={[
      { heading: 'Viagra y sildenafilo', paragraphs: ['Viagra es una marca comercial y sildenafilo es su principio activo. También existen medicamentos genéricos con sildenafilo, pero pueden cambiar la dosis, el formato y los componentes del comprimido.', 'Para identificar una presentación concreta, comprueba el nombre completo, la concentración y las instrucciones incluidas en el envase.'] },
      { heading: 'Cómo funciona', paragraphs: ['El sildenafilo facilita la entrada de sangre al pene cuando existe estimulación sexual. Se utiliza cuando cuesta conseguir o mantener una erección suficiente para la actividad sexual.', 'No aumenta el deseo y no provoca una erección automática. Si el problema se repite, puede ser útil revisar el estrés, el alcohol, la salud cardiovascular y los medicamentos habituales.'] },
      { heading: 'Tiempo de acción, comida y alcohol', paragraphs: ['Suele utilizarse alrededor de una hora antes de la actividad sexual. Una comida abundante o rica en grasa puede retrasar el inicio del efecto.', 'Beber mucho alcohol puede dificultar temporalmente la erección. Si el resultado no es el esperado, no repitas la toma ni lo combines con otro tratamiento por tu cuenta.'] },
       { heading: 'Tratamientos para la disfunción eréctil y receta médica', paragraphs: ['Viagra es un medicamento sujeto a receta. Para conseguir una receta médica para Viagra hace falta una valoración individual por un profesional legalmente facultado, que revisará la causa del problema, los antecedentes, otros tratamientos y las contraindicaciones. La receta electrónica es una forma de emitir y transmitir una prescripción; no elimina esa evaluación clínica.', 'No es legal comprar Viagra online en España mediante una venta telemática, porque los medicamentos sujetos a prescripción no pueden venderse por Internet.'] },
      { heading: 'Precio de Viagra en España: 25 mg, 50 mg y 100 mg', paragraphs: ['Las presentaciones autorizadas de la marca incluyen Viagra 25 mg, Viagra 50 mg y Viagra 100 mg. La concentración describe la cantidad de principio activo, no cuál es adecuada para una persona; esa decisión corresponde al profesional que prescribe.', 'El precio de Viagra en farmacia puede variar según la presentación, el número de comprimidos y las condiciones vigentes. Para saber cuánto cuesta el Viagra en España o cuánto cuesta el Viagra en farmacia, consulta una oficina de farmacia y compara exactamente la misma presentación.'] },
      { heading: 'Interacciones y señales urgentes', paragraphs: ['Viagra no debe combinarse con nitratos, donantes de óxido nítrico ni riociguat porque la tensión arterial puede bajar de forma peligrosa. Algunas enfermedades cardiovasculares, hepáticas u oculares también impiden su uso.', 'Busca ayuda urgente ante dolor torácico, pérdida repentina de visión o audición, una reacción alérgica grave o una erección dolorosa de más de cuatro horas. No uses nitratos para aliviar el dolor torácico después de tomar sildenafilo.'] },
    ]}
    sources={[
      { label: 'CIMA (AEMPS): ficha técnica de Viagra', href: 'https://cima.aemps.es/cima/dochtml/ft/98077006/FT_98077006.html' },
      { label: 'CIMA (AEMPS): prospecto de Viagra', href: 'https://cima.aemps.es/cima/dochtml/p/98077007/Prospecto.html' },
    ]}
    relatedLinks={[
      { label: 'Guía del sildenafilo', href: '/sildenafilo', description: 'Principio activo, seguridad y efectos adversos.' },
      { label: 'Disfunción eréctil', href: '/problemas-de-ereccion', description: 'Causas, evaluación y opciones de tratamiento.' },
      { label: 'Seguridad y compra responsable', href: '/bienestar-intimo', description: 'Riesgos, contraindicaciones y canales legales.' },
    ]}
    faqs={[
      { question: '¿Cuál es el precio del Viagra 100 mg en España o del Viagra 50 mg en farmacia?', answer: 'No existe una cifra única aplicable a todas las presentaciones. El importe depende de la marca o el medicamento genérico, el formato y las condiciones vigentes; una oficina de farmacia puede confirmar el precio de la presentación exacta prescrita.' },
      { question: '¿Viagra 25 mg, 50 mg y 100 mg tienen el mismo precio?', answer: 'No debe suponerse. La concentración y el número de comprimidos identifican presentaciones diferentes. Confirma el precio de Viagra 25 mg, el precio de Viagra 50 mg o el precio de Viagra 100 mg para el envase exacto en una oficina de farmacia.' },
      { question: '¿Cómo conseguir una receta médica para Viagra?', answer: 'Solicita una consulta médica. El profesional valorará la dificultad de erección, tu salud general, otros medicamentos y posibles contraindicaciones antes de decidir si procede una receta médica.' },
      { question: '¿Es legal comprar Viagra online en España?', answer: 'No mediante venta telemática: en España no se permite vender por Internet medicamentos sujetos a prescripción. Desconfía de cualquier web que ofrezca Viagra sin receta.' },
      { question: '¿Cómo saber si el Viagra es original?', answer: 'Comprueba la presentación exacta en CIMA, revisa que el envase y el prospecto coincidan y obtén el medicamento únicamente mediante un canal legal de dispensación. La apariencia por sí sola no confirma la autenticidad.' },
      { question: '¿Cuánto dura el efecto del Viagra?', answer: 'Puede empezar entre 30 y 60 minutos y seguir facilitando una respuesta a las 4–5 horas, siempre con estimulación sexual. Es una referencia aproximada: la respuesta varía y no implica una erección continua.' },
      { question: '¿Cuáles son los efectos secundarios y contraindicaciones de Viagra?', answer: 'Entre los efectos frecuentes figuran dolor de cabeza, rubor, indigestión, congestión nasal, mareo y alteraciones visuales. Está contraindicado con nitratos, donantes de óxido nítrico y riociguat, entre otras situaciones que debe revisar un profesional.' },
      { question: '¿Existen alternativas a Viagra?', answer: 'Sí. Según la causa, el abordaje puede incluir hábitos, atención psicológica o sexológica, otros medicamentos, dispositivos o tratamientos especializados. Un profesional debe valorar qué alternativa resulta adecuada y segura.' },
    ]}
  />;
}
