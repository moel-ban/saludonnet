import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor('/relaciones-de-pareja');

export default function Page() {
  return <TopicPage path="/relaciones-de-pareja" eyebrow="RELACIONES DE PAREJA" title="Disfunción eréctil y comunicación en pareja" lead="Las dificultades de erección pueden generar presión, distancia o interpretaciones equivocadas. Hablar con respeto ayuda a separar el problema de la autoestima y del afecto." image="/images/couples/pareja-comunicacion.webp" imageAlt="Pareja adulta hablando con atención y cercanía" sections={[
    { heading: 'Evitar la culpa', paragraphs: ['Una dificultad de erección no demuestra falta de deseo, atracción o compromiso. Puede depender de muchos factores físicos y emocionales.', 'Evitar reproches y conclusiones rápidas facilita una conversación más segura y reduce la presión sobre el siguiente encuentro.'] },
    { heading: 'Cómo iniciar la conversación', paragraphs: ['Elige un momento tranquilo y habla desde la experiencia propia: qué has notado, cómo te sientes y qué apoyo necesitas. Escuchar sin intentar resolverlo todo de inmediato puede ser útil.', 'La intimidad no se limita a una respuesta física. Mantener otras formas de cercanía puede reducir la sensación de examen o fracaso.'] },
    { heading: 'Buscar ayuda juntos', paragraphs: ['Si el problema persiste, una consulta sanitaria puede estudiar causas y tratamientos. En algunas situaciones también puede ayudar un profesional de psicología o sexología con cualificación verificable.', 'Puedes ofrecerte a acompañar, escuchar y ayudar a preparar preguntas. La decisión final corresponde siempre a la persona afectada.'] },
  ]} sources={[
    { label: 'MedlinePlus: disfunción eréctil', href: 'https://medlineplus.gov/spanish/erectiledysfunction.html' },
    { label: 'European Association of Urology: información para pacientes', href: 'https://patients.uroweb.org/condition/erectile-dysfunction' },
  ]} relatedLinks={[
    { label: 'Dificultad para mantener la erección', href: '/blog/no-puedo-mantener-la-ereccion', description: 'Factores frecuentes y datos útiles para preparar una consulta.' },
    { label: 'Salud sexual masculina: deseo, erección y eyaculación', href: '/blog/salud-sexual-masculina-ereccion-deseo-eyaculacion', description: 'Diferencias entre procesos que pueden cambiar de forma independiente.' },
    { label: 'Disfunción eréctil', href: '/problemas-de-ereccion', description: 'Causas y evaluación profesional.' },
    { label: 'Salud sexual masculina', href: '/salud-sexual-masculina', description: 'Visión general del bienestar sexual.' },
  ]}/>;
}
