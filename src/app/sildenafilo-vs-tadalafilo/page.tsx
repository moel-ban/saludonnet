import { TopicPage } from '@/components/topic-page';
import { metadataFor } from '@/lib/seo';

export const metadata = metadataFor('/sildenafilo-vs-tadalafilo');

export default function ComparisonPage() {
  return <TopicPage
    path="/sildenafilo-vs-tadalafilo"
    eyebrow="COMPARACIÓN"
    title="Diferencias entre sildenafilo y tadalafilo"
    lead="Viagra y Cialis son marcas cuyos principios activos son sildenafilo y tadalafilo. Aunque se utilizan para tratar la disfunción eréctil, presentan diferencias en el tiempo de acción, la duración y otros aspectos que debe valorar un profesional."
    image="/images/lifestyle/pareja-conexion.webp"
    imageAlt="Pareja adulta conversando de forma tranquila"
    sections={[
      { heading: 'Qué diferencia hay entre Viagra y Cialis', paragraphs: ['Sildenafilo y tadalafilo pertenecen al grupo de inhibidores de la PDE5. Viagra es una marca de sildenafilo y Cialis es una marca de tadalafilo; también existen medicamentos genéricos autorizados.', 'Los dos favorecen el flujo sanguíneo cuando existe estimulación sexual. No aumentan el deseo ni provocan una erección automática, pero su inicio, duración, interacción con los alimentos y perfil individual pueden ser distintos.'] },
      { heading: 'Cuándo empiezan y cuánto duran', paragraphs: ['El sildenafilo suele empezar a actuar entre 30 y 60 minutos y, en estudios del medicamento, todavía podía producir una respuesta a la estimulación a las 4–5 horas. En Cialis de 10 y 20 mg, el efecto puede comenzar desde los 30 minutos y seguir disponible hasta 36 horas.', 'Esas ventanas son aproximadas y no significan una erección continua. La respuesta aparece solo con estimulación y puede variar de una persona a otra.'] },
      { heading: 'Comida y alcohol', paragraphs: ['Una comida abundante o rica en grasa puede retrasar el inicio del sildenafilo. La absorción del tadalafilo no cambia de forma relevante con los alimentos.', 'Beber mucho alcohol puede dificultar la erección. Con tadalafilo también puede aumentar la bajada de tensión y provocar mareo al levantarse.'] },
       { heading: 'Viagra precio en España y elección del tratamiento', paragraphs: ['El precio de Viagra en España, el del sildenafilo y el del tadalafilo dependen de la marca o el genérico, la concentración, el formato y las condiciones vigentes. Una comparación útil debe hacerse entre presentaciones equivalentes y confirmarse en una oficina de farmacia.', 'El precio no determina cuál es más adecuado. La elección requiere receta médica y debe considerar la duración esperada, los antecedentes, las interacciones, los efectos adversos y las preferencias explicadas durante la consulta.'] },
      { heading: 'Efectos e interacciones importantes', paragraphs: ['Ambos pueden causar dolor de cabeza, rubor, indigestión o congestión nasal. Con tadalafilo también son frecuentes el dolor de espalda y los dolores musculares.', 'No deben mezclarse entre sí ni combinarse con nitratos o riociguat, porque la tensión arterial puede bajar de forma peligrosa. El dolor torácico, una pérdida repentina de visión o audición o una erección dolorosa de más de cuatro horas requieren atención urgente.'] },
    ]}
    sources={[
      { label: 'CIMA (AEMPS): ficha técnica de sildenafilo', href: 'https://cima.aemps.es/cima/dochtml/ft/72232/FT_72232.html' },
      { label: 'CIMA (AEMPS): ficha técnica de Cialis (tadalafilo)', href: 'https://cima.aemps.es/cima/dochtml/ft/02237002/FT_02237002.html' },
    ]}
    relatedLinks={[
      { label: 'Guía del sildenafilo', href: '/sildenafilo', description: 'Efectos, duración farmacológica y seguridad.' },
      { label: 'Guía del tadalafilo', href: '/tadalafilo', description: 'Características y precauciones oficiales.' },
      { label: 'Viagra', href: '/viagra', description: 'Información sobre la marca y su principio activo.' },
    ]}
    faqs={[
      { question: '¿Qué diferencia hay entre Viagra y Cialis?', answer: 'Viagra contiene sildenafilo y Cialis contiene tadalafilo. Ambos necesitan estimulación sexual, pero difieren sobre todo en la duración, la influencia de los alimentos y algunos efectos adversos.' },
      { question: '¿Viagra o Cialis tienen el mismo precio?', answer: 'No debe suponerse. El importe depende de la marca o el genérico, la concentración y el formato. Compara la presentación exacta en una oficina de farmacia, sin utilizar el precio como criterio único de tratamiento.' },
    ]}
  />;
}
