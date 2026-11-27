import { TopicPage } from '@/components/topic-page';
import { metadataFor } from '@/lib/seo';

export const metadata = metadataFor('/tadalafilo');

export default function TadalafiloPage() {
  return <TopicPage
    path="/tadalafilo"
    eyebrow="PRINCIPIO ACTIVO"
    title="Tadalafilo precio en farmacia: seguridad y duración"
    lead="El tadalafilo es un principio activo utilizado para tratar la disfunción eréctil. Se diferencia por una ventana de acción más prolongada y porque los alimentos no suelen retrasar su absorción."
    image="/images/wellness/hombre-bienestar-paseo.webp"
    imageAlt="Hombre adulto paseando al aire libre"
    sections={[
       { heading: 'Qué es y cómo funciona en tratamientos para la disfunción eréctil', paragraphs: ['Tadalafilo es el principio activo de Cialis y de distintas presentaciones genéricas. Pertenece al grupo de inhibidores de la PDE5 y favorece la entrada de sangre al pene cuando existe estimulación sexual.', 'No aumenta el deseo ni mantiene una erección de forma continua. La estimulación sigue siendo necesaria para que se produzca la respuesta.'] },
      { heading: 'Inicio, duración y alimentos', paragraphs: ['En Cialis de 10 y 20 mg, la actividad sexual puede iniciarse desde al menos 30 minutos después de tomarlo y el medicamento puede seguir siendo efectivo hasta 36 horas.', 'Esa ventana es más amplia que la del sildenafilo, pero no garantiza el mismo resultado a todas las personas. Puede tomarse con o sin alimentos porque la comida no modifica de forma relevante su absorción.'] },
      { heading: 'Alcohol, interacciones y contraindicaciones', paragraphs: ['El consumo excesivo de alcohol puede dificultar la erección y reducir temporalmente la tensión arterial. Junto con tadalafilo puede aumentar el riesgo de mareo al ponerse de pie.', 'No debe combinarse con nitratos, riociguat ni otros tratamientos para la erección. Tampoco es adecuado en determinadas enfermedades cardiovasculares, con tensión baja o alta no controlada, ni tras algunos problemas cardiovasculares recientes.'] },
      { heading: 'Efectos frecuentes y señales de alarma', paragraphs: ['Los efectos frecuentes incluyen dolor de cabeza, indigestión, rubor, congestión nasal, dolor de espalda y dolores musculares.', 'Busca ayuda urgente ante dolor torácico, una reacción alérgica grave, pérdida repentina de visión o audición o una erección dolorosa que dure más de cuatro horas. Si aparece dolor torácico, no uses nitratos.'] },
      { heading: 'Conservación', paragraphs: ['Mantén el medicamento fuera de la vista y del alcance de los niños y no lo utilices después de la fecha de caducidad.', 'Cialis debe conservarse en su embalaje original, protegido de la humedad y a menos de 30 °C. Comprueba el envase porque otras presentaciones pueden indicar condiciones distintas.'] },
    ]}
    sources={[
      { label: 'CIMA (AEMPS): ficha técnica de Cialis', href: 'https://cima.aemps.es/cima/dochtml/ft/02237002/FT_02237002.html' },
      { label: 'CIMA (AEMPS): buscador oficial de medicamentos', href: 'https://cima.aemps.es/cima/publico/home.html' },
    ]}
    relatedLinks={[
      { label: 'Sildenafilo frente a tadalafilo', href: '/sildenafilo-vs-tadalafilo', description: 'Diferencias farmacológicas y precauciones compartidas.' },
      { label: 'Disfunción eréctil', href: '/problemas-de-ereccion', description: 'Por qué conviene valorar causas y opciones.' },
      { label: 'Seguridad del tratamiento', href: '/bienestar-intimo', description: 'Contraindicaciones y canales autorizados.' },
    ]}
  />;
}
