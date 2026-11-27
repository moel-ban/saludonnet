import type { Metadata } from 'next';
import { TopicPage } from '@/components/topic-page';
import { metadataFor } from '@/lib/seo';

export const metadata: Metadata = metadataFor('/salud-sexual-masculina');

export default function Page() {
  return <TopicPage path="/salud-sexual-masculina" eyebrow="SALUD SEXUAL MASCULINA" title="Salud sexual masculina: información, consulta y recursos" lead="La salud sexual masculina incluye aspectos físicos, emocionales y relacionales. Informarte puede ayudarte a reconocer cambios, preparar una consulta médica y evitar decisiones inseguras." image="/images/wellness/hombre-bienestar-paseo.webp" imageAlt="Hombre adulto paseando como parte de su bienestar general" sections={[
    { heading: 'Mucho más que la función eréctil', paragraphs: ['La salud sexual masculina abarca el deseo, la respuesta sexual, la comodidad, la comunicación y la forma en que estos aspectos afectan al bienestar. El deseo sexual masculino, la libido masculina y la vitalidad masculina pueden variar según la salud general y el contexto. Los cambios ocasionales no siempre indican una enfermedad, pero los problemas persistentes merecen valoración profesional.', 'El bienestar sexual masculino también se relaciona con el rendimiento sexual masculino y la salud íntima masculina, sin reducirlos a una única medida. La edad, la salud cardiovascular, la diabetes, algunos medicamentos, el estrés, el sueño y el estado emocional pueden influir. Una explicación individual requiere historia clínica y, cuando corresponda, exploración o pruebas.'] },
    { heading: 'Cuándo solicitar una consulta médica', paragraphs: ['Conviene pedir ayuda cuando las dificultades de erección se repiten, generan preocupación, afectan a la relación o aparecen junto a otros síntomas. La consulta médica permite valorar causas físicas y psicológicas sin asumir que exista una única explicación.', 'La atención primaria puede iniciar el estudio y derivar a Urología cuando resulte apropiado. Ante dolor intenso, síntomas cardiovasculares o una erección prolongada que no desaparece, busca atención urgente.'] },
    { heading: 'Tratamiento médico e información segura', paragraphs: ['Existen cambios de hábitos, apoyo psicológico y diferentes tratamientos médicos. La elección depende de la causa, otras enfermedades y los medicamentos que ya se utilizan; una guía general no sustituye la indicación individual.', 'Sildenafilo y tadalafilo son principios activos diferentes. Ambos tienen contraindicaciones e interacciones importantes; no deben elegirse únicamente por publicidad, testimonios, precio o duración percibida.'] },
  ]} sources={[
    { label: 'MedlinePlus: disfunción eréctil', href: 'https://medlineplus.gov/spanish/erectiledysfunction.html' },
    { label: 'AEMPS: medicamentos ilegales y compra segura', href: 'https://www.aemps.gob.es/medicamentos-de-uso-humano/medicamentos-ilegales/' },
  ]} relatedLinks={[
    { label: 'Salud sexual masculina: deseo, erección y eyaculación', href: '/blog/salud-sexual-masculina-ereccion-deseo-eyaculacion', description: 'Cómo distinguir dimensiones relacionadas de la respuesta sexual.' },
    { label: 'Testosterona baja: causas, síntomas y evaluación', href: '/blog/testosterona-baja-hombres-causas-sintomas', description: 'Qué síntomas orientan una consulta y por qué el diagnóstico requiere análisis.' },
    { label: 'Qué es la disfunción eréctil', href: '/problemas-de-ereccion', description: 'Definición y contexto general.' },
    { label: 'Salud cardiovascular masculina', href: '/guias/salud-cardiovascular-masculina', description: 'Circulación, factores de riesgo y seguimiento.' },
    { label: 'Cuándo consultar al urólogo', href: '/guias/cuando-consultar-al-urologo', description: 'Cuándo solicitar una valoración.' },
  ]} faqs={[
    { question: '¿La salud sexual se limita a la función eréctil?', answer: 'No. También incluye el deseo, la comodidad, la respuesta sexual, la comunicación y su relación con el bienestar general.' },
    { question: '¿Cuándo conviene consultar por un cambio?', answer: 'Cuando se repite, persiste, preocupa, afecta al bienestar o aparece junto a otros síntomas, conviene solicitar una valoración profesional.' },
    { question: '¿La información de saludonnet sustituye una consulta?', answer: 'No. Ofrece contexto y fuentes para preparar preguntas, pero no realiza diagnósticos ni indica tratamientos individuales.' },
  ]}/>;
}
