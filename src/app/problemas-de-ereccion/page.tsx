import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor('/problemas-de-ereccion');

export default function Page() {
  return <TopicPage path="/problemas-de-ereccion" eyebrow="DISFUNCIÓN ERÉCTIL" title="Disfunción eréctil: evaluación y tratamiento" lead="La disfunción eréctil, también llamada a veces impotencia masculina, es la dificultad persistente para obtener o mantener una erección suficiente. Puede tener causas físicas, psicológicas o combinadas y merece una evaluación sin estigma." image="/images/people/hombre-reflexion-salud-sexual.webp" imageAlt="Hombre adulto reflexionando sobre un cambio en su salud" sections={[
    { heading: 'Qué significa y cuándo deja de ser ocasional', paragraphs: ['Una dificultad aislada puede relacionarse con cansancio, estrés, alcohol u otras circunstancias. Cuando el problema se repite o persiste, puede considerarse disfunción eréctil y conviene consultarlo.', 'La intensidad y la frecuencia varían. No es necesario esperar a que el problema sea completo para pedir orientación.'] },
    { heading: 'Un problema con causas diversas', paragraphs: ['Pueden intervenir factores vasculares, neurológicos, hormonales, emocionales, relacionales o relacionados con medicamentos. A veces coinciden varios y los síntomas por sí solos no permiten identificar el origen.', 'La guía específica sobre causas desarrolla estos factores sin convertirlos en un autodiagnóstico.'] },
    { heading: 'Evaluación, consulta médica y urología', paragraphs: ['La evaluación suele comenzar con una consulta médica sobre síntomas, antecedentes, medicamentos y bienestar emocional. Atención primaria puede realizar la valoración inicial y derivar a Urología u otra especialidad si hacen falta exploración física, análisis u otras pruebas.', 'Hablar con claridad sobre cuándo aparece el problema, si existen erecciones espontáneas y qué otros síntomas hay puede ayudar a orientar la consulta.'] },
    { heading: 'Tratamientos para la disfunción eréctil en España', paragraphs: ['El tratamiento de la disfunción eréctil puede incluir hábitos saludables, control de enfermedades asociadas, apoyo psicológico o sexológico, dispositivos y medicamentos cuando están indicados. No todas las opciones son adecuadas para todas las personas, por lo que el tratamiento médico debe adaptarse a la causa y a la situación individual.', 'Las llamadas pastillas para la disfunción eréctil incluyen inhibidores de la PDE5, como sildenafilo y tadalafilo. Necesitan estimulación sexual, requieren receta y presentan contraindicaciones importantes, especialmente con nitratos. No deben adquirirse ni combinarse por cuenta propia.'] },
    { heading: 'Precio del tratamiento para la disfunción eréctil', paragraphs: ['No existe un precio único del tratamiento de la disfunción eréctil. El coste depende de la evaluación necesaria y del enfoque indicado: cambios de hábitos, apoyo psicológico o sexológico, un medicamento concreto, un dispositivo u otra intervención.', 'Para conocer el precio de un tratamiento para la disfunción eréctil, solicita información al profesional o centro sanitario y, si existe una prescripción, confirma en una oficina de farmacia el medicamento y la presentación exactos.'] },
  ]} sources={[
    { label: 'MedlinePlus: disfunción eréctil', href: 'https://medlineplus.gov/spanish/erectiledysfunction.html' },
    { label: 'CIMA/AEMPS: ficha técnica de sildenafilo', href: 'https://cima.aemps.es/cima/dochtml/ft/72232/FT_72232.html' },
  ]} relatedLinks={[
    { label: 'Disfunción eréctil: causas, evaluación y tratamiento', href: '/blog/disfuncion-erectil-causas-evaluacion-tratamiento', description: 'Una explicación detallada de la valoración y los enfoques disponibles.' },
    { label: 'Qué hacer si no puedes mantener la erección', href: '/blog/no-puedo-mantener-la-ereccion', description: 'Cómo describir el patrón y preparar una consulta profesional.' },
    { label: 'Problemas de erección a partir de los 50 años', href: '/blog/problemas-ereccion-50-anos', description: 'Factores vasculares, metabólicos y de salud general que conviene revisar.' },
    { label: 'Causas de la disfunción eréctil', href: '/guias/causas-de-la-disfuncion-erectil', description: 'Factores físicos, emocionales y farmacológicos.' },
    { label: 'Cuándo consultar al urólogo', href: '/guias/cuando-consultar-al-urologo', description: 'Cuándo pedir valoración y cómo prepararla.' },
    { label: 'Salud cardiovascular masculina', href: '/guias/salud-cardiovascular-masculina', description: 'Circulación, factores de riesgo y seguimiento.' },
  ]} faqs={[
    { question: '¿Una dificultad ocasional es disfunción eréctil?', answer: 'No necesariamente. El término suele referirse a una dificultad repetida o persistente para obtener o mantener una erección suficiente.' },
    { question: '¿Puede tener más de una causa?', answer: 'Sí. Pueden coincidir factores físicos, emocionales, relacionales y relacionados con medicamentos.' },
    { question: '¿Cuándo conviene pedir ayuda?', answer: 'Cuando el cambio se repite, preocupa, afecta al bienestar o aparece con otros síntomas, conviene solicitar una valoración profesional.' },
    { question: '¿Qué tratamiento existe para la disfunción eréctil?', answer: 'Depende de la causa y puede incluir hábitos, atención psicológica o sexológica, medicamentos con receta, dispositivos o tratamientos especializados. La evaluación profesional permite elegir una opción segura.' },
    { question: '¿Impotencia masculina y disfunción eréctil significan lo mismo?', answer: 'Impotencia masculina es una expresión tradicional y menos precisa. En el ámbito sanitario se utiliza disfunción eréctil para describir la dificultad persistente para obtener o mantener una erección suficiente.' },
  ]}/>;
}
