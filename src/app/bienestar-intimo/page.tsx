import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor('/bienestar-intimo');

export default function Page() {
  return <TopicPage path="/bienestar-intimo" eyebrow="SEGURIDAD" title="Seguridad de los tratamientos para la erección" lead="Antes de utilizar un tratamiento para la erección, conviene revisar las interacciones, el consumo de alcohol y las señales que requieren atención rápida." image="/images/editorial/informacion-salud-tablet.webp" imageAlt="Persona adulta consultando información sanitaria fiable" sections={[
    { heading: 'Prepara una lista de lo que tomas', paragraphs: ['Anota los medicamentos, suplementos y productos de herbolario que utilizas. Incluye tratamientos ocasionales y cualquier medicamento para el dolor de pecho, la tensión arterial o la próstata.', 'Esta lista ayuda a detectar interacciones y evita combinar productos que actúan de forma parecida. No suspendas un medicamento habitual para poder usar otro.'] },
    { heading: 'Por qué los nitratos son importantes', paragraphs: ['Los nitratos se utilizan, entre otros motivos, para tratar la angina de pecho. Junto con sildenafilo o tadalafilo potencian la dilatación de los vasos sanguíneos y pueden provocar una bajada peligrosa de la tensión arterial.', 'Si aparece dolor torácico después de usar uno de estos tratamientos, no tomes nitratos para aliviarlo: busca ayuda urgente e indica qué medicamento has utilizado y cuándo.'] },
    { heading: 'Alcohol y combinaciones', paragraphs: ['Una cantidad elevada de alcohol puede dificultar la erección. Con tadalafilo también puede aumentar el mareo al levantarse debido a una bajada de tensión.', 'No combines sildenafilo y tadalafilo ni añadas otros productos para la erección. Mezclarlos no garantiza un efecto mejor y puede aumentar los riesgos.'] },
    { heading: 'Comprueba la presentación concreta', paragraphs: ['Antes de utilizar un producto, comprueba el nombre completo, el principio activo, la concentración, la fecha de caducidad y el estado del envase. Dos presentaciones parecidas pueden tener componentes o instrucciones diferentes.', 'Una fotografía ayuda a reconocer el envase, pero no confirma por sí sola la composición ni la autenticidad. No utilices un producto si su origen no está claro o si el embalaje está abierto o deteriorado.'] },
  ]} sources={[
    { label: 'CIMA/AEMPS: información de sildenafilo', href: 'https://cima.aemps.es/cima/dochtml/ft/72232/FT_72232.html' },
    { label: 'CIMA/AEMPS: ficha técnica de Cialis', href: 'https://cima.aemps.es/cima/dochtml/ft/02237002/FT_02237002.html' },
  ]} relatedLinks={[
    { label: 'Efectos secundarios del sildenafilo', href: '/blog/efectos-secundarios-sildenafilo', description: 'Reacciones frecuentes, señales de urgencia e interacciones relevantes.' },
    { label: 'Hábitos que pueden apoyar la función eréctil', href: '/blog/como-mejorar-la-ereccion-habitos-consejos', description: 'Medidas realistas para cuidar la salud vascular y emocional.' },
    { label: 'Sildenafilo', href: '/sildenafilo', description: 'Contraindicaciones y efectos adversos.' },
    { label: 'Tadalafilo', href: '/tadalafilo', description: 'Precauciones y duración farmacológica.' },
    { label: 'Preguntas frecuentes', href: '/faq', description: 'Respuestas sobre productos, seguridad y funcionamiento del catálogo.' },
  ]}/>;
}
