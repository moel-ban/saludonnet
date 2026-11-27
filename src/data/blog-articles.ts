import { orderedBatchBlogArticles } from './blog-articles-batch';
import { draftPartnerArticle } from './blog-article-draft';

export type BlogArticleImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type BlogArticleSubsection = {
  id: string;
  heading: string;
  paragraphs: readonly BlogArticleParagraph[];
};

export type BlogArticleComparisonTable = {
  columns: readonly [string, string, string];
  rows: readonly {
    approach: string;
    description: string;
    considerations: string;
  }[];
};

export type BlogArticleSection = {
  id: string;
  heading: string;
  paragraphs: readonly BlogArticleParagraph[];
  subsections?: readonly BlogArticleSubsection[];
  image?: BlogArticleImage;
  table?: BlogArticleComparisonTable;
};

export type BlogArticleInternalLink = {
  href: string;
  label: string;
  description?: string;
};

export type BlogArticleFaq = {
  question: string;
  answer: string;
};

export type BlogArticleSource = {
  href: string;
  label: string;
};

export type BlogArticleBrandParagraph = {
  beforeBrand: string;
  afterBrand: string;
};

export type BlogArticleLinkedParagraph = {
  beforeLink: string;
  link: BlogArticleInternalLink;
  afterLink: string;
};

export type BlogArticleParagraph = string | BlogArticleBrandParagraph | BlogArticleLinkedParagraph;

export type BlogArticle = {
  title: string;
  slug: string;
  category: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  featuredImage: BlogArticleImage;
  introduction: readonly BlogArticleParagraph[];
  content: readonly BlogArticleSection[];
  internalLinks: readonly BlogArticleInternalLink[];
  relatedProductSlugs?: readonly string[];
  faq?: readonly BlogArticleFaq[];
  conclusion: {
    paragraphs: readonly BlogArticleParagraph[];
    link: BlogArticleInternalLink;
  };
  sources?: readonly BlogArticleSource[];
  publishedAt?: string;
  updatedAt?: string;
  editorialStatus?: 'approved' | 'draft';
};

// Add only articles whose topic, copy, imagery and metadata have been approved.
export const blogArticles: readonly BlogArticle[] = [
  {
    title: 'Disfunción eréctil: causas, evaluación y opciones de tratamiento',
    slug: 'disfuncion-erectil-causas-evaluacion-tratamiento',
    category: 'Salud sexual masculina',
    metaTitle: 'Disfunción eréctil: evaluación y tratamiento | saludonnet',
    metaDescription: 'Conoce qué es la disfunción eréctil, sus posibles causas, cómo se evalúa y qué opciones de tratamiento existen. Guía de saludonnet.',
    summary: 'Una guía clara para comprender por qué puede aparecer, qué revisa una evaluación clínica y cómo se elige un enfoque de tratamiento según cada situación.',
    featuredImage: {
      src: '/images/blog/disfuncion-erectil-saludonnet.webp',
      alt: 'Paciente adulto conversando con un profesional sanitario sobre salud sexual masculina',
      width: 1200,
      height: 630,
    },
    introduction: [{
      beforeBrand: 'La disfunción eréctil es la dificultad recurrente para conseguir o mantener una erección suficiente para una actividad sexual satisfactoria. Puede relacionarse con la circulación, el sistema nervioso, las hormonas, la salud emocional o una combinación de factores. Un episodio aislado no permite diagnosticarla. En esta guía de ',
      afterBrand: ' explicamos qué causas se valoran, cómo suele realizarse la evaluación clínica, qué profesionales pueden ayudar y qué grupos de tratamiento existen, siempre desde una perspectiva informativa y sin sustituir una consulta individual.',
    }],
    content: [
      {
        id: 'que-es-disfuncion-erectil',
        heading: '¿Qué es la disfunción eréctil?',
        paragraphs: [
          'La erección depende de una coordinación precisa entre estímulos, cerebro, nervios, hormonas y flujo sanguíneo. La disfunción eréctil aparece cuando la dificultad para iniciar o mantener esa respuesta se repite y afecta a la experiencia sexual. No implica necesariamente una ausencia total de erecciones: algunas personas las consiguen en determinados momentos, pero no con la firmeza o la duración que necesitan.',
          'Una experiencia ocasional es diferente. El cansancio, una etapa de estrés, el consumo de alcohol, una preocupación concreta o un encuentro vivido con presión pueden influir temporalmente. La persistencia, la recurrencia y el impacto personal son los elementos que hacen razonable solicitar una valoración. La edad puede aumentar la presencia de factores asociados, pero la dificultad no debe asumirse como una consecuencia inevitable de envejecer.',
          'Tampoco es un juicio sobre el deseo, la masculinidad o la relación de pareja. El deseo sexual y la función eréctil son aspectos distintos, aunque pueden influirse mutuamente. Hablar del problema con un profesional permite separar ideas preconcebidas de datos clínicos y abordar el bienestar sexual con la misma normalidad que otras áreas de la salud.',
        ],
      },
      {
        id: 'causas-disfuncion-erectil',
        heading: '¿Cuáles son las causas de la disfunción eréctil?',
        paragraphs: [
          'No existe una causa única aplicable a todas las personas. La función eréctil puede cambiar cuando se altera el aporte de sangre, la transmisión nerviosa, el equilibrio hormonal o la respuesta emocional. Con frecuencia intervienen varios elementos y su importancia cambia según los antecedentes, el momento vital y la forma en que comenzaron los síntomas.',
          'Esta diversidad explica por qué comparar la experiencia propia con la de otra persona suele ser poco útil. La evaluación busca reconocer patrones y factores tratables sin convertir una lista general en un diagnóstico automático.',
        ],
        image: {
          src: '/images/blog/causas-disfuncion-erectil.webp',
          alt: 'Ilustración de factores físicos, psicológicos y de estilo de vida relacionados con la función eréctil',
          width: 800,
          height: 500,
          caption: 'La función eréctil puede verse influida por factores físicos, emocionales y contextuales que se relacionan entre sí.',
        },
        subsections: [
          {
            id: 'factores-fisicos',
            heading: 'Factores físicos',
            paragraphs: [
              'Entre los factores físicos se valoran los problemas que afectan a los vasos sanguíneos y a la circulación, ciertas alteraciones metabólicas, los cambios hormonales, algunas enfermedades neurológicas, las lesiones o cirugías previas y los trastornos del sueño. La tensión arterial elevada, la diabetes, el colesterol alto, el tabaquismo y el exceso de peso también pueden compartir mecanismos vasculares relevantes.',
              'Algunos tratamientos médicos y el consumo de determinadas sustancias pueden influir. Esto no significa que deba suspenderse un tratamiento por cuenta propia. El profesional necesita revisar la lista completa de medicamentos, complementos y sustancias para valorar relaciones temporales, alternativas seguras y el riesgo de interacciones.',
            ],
          },
          {
            id: 'factores-psicologicos',
            heading: 'Factores psicológicos',
            paragraphs: [
              'El estrés sostenido, la ansiedad, el estado de ánimo bajo, experiencias sexuales difíciles o los conflictos de pareja pueden interferir con la respuesta eréctil. La ansiedad de anticipación puede formar un círculo: una dificultad genera preocupación y esa preocupación aumenta la vigilancia y la tensión en el siguiente encuentro.',
              'Que exista un componente psicológico no convierte el problema en imaginario. La respuesta sexual está conectada con el sistema nervioso y con el estado emocional. Un entorno de confianza, la comunicación y, cuando está indicado, el apoyo psicológico o psicosexual pueden formar parte real del abordaje.',
            ],
          },
          {
            id: 'factores-mixtos',
            heading: 'Factores mixtos',
            paragraphs: [
              'Lo físico y lo psicológico no funcionan como compartimentos separados. Una alteración circulatoria leve puede iniciar la dificultad y la preocupación posterior puede mantenerla. Del mismo modo, una etapa emocional compleja puede coincidir con factores de salud que conviene revisar.',
              'Por eso la evaluación evita conclusiones rápidas basadas solo en la edad, en la presencia de erecciones espontáneas o en cómo ocurrió un único encuentro. La combinación de historia clínica, contexto sexual y exploraciones seleccionadas ofrece una imagen más útil.',
            ],
          },
        ],
      },
      {
        id: 'salud-cardiovascular',
        heading: 'Disfunción eréctil y salud cardiovascular',
        paragraphs: [
          'Una erección necesita que los vasos sanguíneos permitan la entrada y el mantenimiento de un flujo adecuado. Por ese motivo, la salud vascular y la función eréctil comparten factores como la hipertensión, la diabetes, el colesterol elevado, el tabaquismo y el sedentarismo. Las guías urológicas recomiendan considerar el contexto cardiovascular dentro de la evaluación, especialmente cuando la dificultad parece tener un componente vascular.',
          'Esta relación no significa que una dificultad de erección confirme una enfermedad del corazón. Tampoco permite calcular el riesgo personal sin conocer los antecedentes y otros datos. Su utilidad es preventiva: un cambio persistente puede abrir una conversación sobre tensión arterial, metabolismo, actividad física, síntomas cardiovasculares y controles pendientes.',
          'Si aparecen dolor en el pecho, falta de aire intensa, desmayo u otros síntomas potencialmente urgentes, debe solicitarse atención inmediata. Para el resto de situaciones, atención primaria puede realizar una primera valoración y decidir si son necesarias pruebas o una derivación. La revisión cardiovascular forma parte del cuidado global, no de una explicación alarmista del síntoma.',
        ],
      },
      {
        id: 'evaluacion-disfuncion-erectil',
        heading: '¿Cómo se evalúa la disfunción eréctil?',
        paragraphs: [
          'La evaluación suele empezar con una conversación confidencial. El profesional puede preguntar cuándo comenzaron los cambios, con qué frecuencia ocurren, si varían según la situación, si existen erecciones espontáneas, cómo están el deseo y la eyaculación y qué impacto tiene el problema. También revisará enfermedades previas, intervenciones, salud emocional, sueño, hábitos y todos los tratamientos o complementos utilizados.',
          'Estas preguntas no son un examen que deba responderse “bien”. Ayudan a reconocer el patrón y a decidir qué aspectos merece la pena explorar. Los cuestionarios clínicos pueden ordenar la información o seguir la evolución, pero su resultado no sustituye el juicio profesional ni establece por sí solo la causa.',
        ],
        image: {
          src: '/images/blog/evaluacion-disfuncion-erectil.webp',
          alt: 'Profesional sanitaria revisando una evaluación de salud con un paciente adulto',
          width: 800,
          height: 500,
          caption: 'La historia médica, sexual y emocional orienta qué exploraciones pueden aportar información en cada caso.',
        },
        subsections: [
          {
            id: 'exploracion-y-pruebas',
            heading: 'Exploración y pruebas según el contexto',
            paragraphs: [
              'Según la historia, la valoración puede incluir tensión arterial, exploración general y revisión de signos vasculares, neurológicos, hormonales o genitales. En algunos casos se solicitan análisis para estudiar glucosa, lípidos u hormonas. Las pruebas especializadas de flujo sanguíneo u otras evaluaciones no son necesarias para todo el mundo; se reservan para situaciones en las que pueden cambiar la decisión clínica.',
              'No hay una única prueba que explique todos los casos. Del mismo modo, conservar erecciones matutinas o presentar dificultades solo en algunas situaciones aporta información, pero no confirma de forma aislada un origen psicológico. La interpretación debe integrar el conjunto.',
            ],
          },
        ],
      },
      {
        id: 'profesional-evaluacion',
        heading: '¿Qué profesional puede evaluar la disfunción eréctil?',
        paragraphs: [
          'El médico de atención primaria es un punto de partida adecuado. Puede revisar la salud general, los factores cardiovasculares y metabólicos, los tratamientos habituales y el estado emocional. También puede solicitar pruebas iniciales y coordinar la atención con otros profesionales cuando el contexto lo requiera.',
          'Urología aporta una valoración especializada de la función sexual y del aparato genitourinario, sobre todo si los síntomas persisten, existen hallazgos físicos, se necesitan pruebas específicas o las primeras medidas no han funcionado. Según los factores identificados, también pueden intervenir profesionales de cardiología, endocrinología, psicología o sexología clínica. La atención coordinada es especialmente útil cuando existen causas mixtas.',
        ],
      },
      {
        id: 'opciones-tratamiento',
        heading: 'Opciones de tratamiento para la disfunción eréctil',
        paragraphs: [
          'El tratamiento se elige después de valorar causas, preferencias, expectativas, salud cardiovascular, otros problemas médicos y posibles interacciones. No existe una opción universal ni una jerarquía idéntica para todas las personas. A menudo se combinan medidas dirigidas a la salud general con un apoyo específico para la función sexual.',
        ],
        subsections: [
          {
            id: 'condiciones-subyacentes',
            heading: 'Abordar condiciones de salud subyacentes',
            paragraphs: [
              'Mejorar el control de la tensión arterial, la diabetes, las alteraciones del colesterol, los problemas hormonales o el sueño puede formar parte del plan cuando estos factores están presentes. También se revisan los tratamientos habituales, pero cualquier cambio debe acordarse con el profesional que los indicó.',
            ],
          },
          {
            id: 'habitos-y-estilo-de-vida',
            heading: 'Hábitos y factores modificables',
            paragraphs: [
              'La actividad física adaptada, una alimentación equilibrada, dejar el tabaco, moderar el alcohol, dormir de forma suficiente y cuidar el peso favorecen la salud vascular y metabólica. Sus efectos no son inmediatos ni sustituyen una evaluación, pero pueden mejorar el contexto general y reducir riesgos compartidos.',
            ],
          },
          {
            id: 'apoyo-psicologico',
            heading: 'Apoyo psicológico o psicosexual',
            paragraphs: [
              'Cuando intervienen ansiedad, estrés, estado de ánimo, presión por el rendimiento o dificultades de comunicación, el apoyo psicológico o psicosexual puede trabajar pensamientos, expectativas y formas de relacionarse. Puede realizarse de manera individual o en pareja y también complementar otros enfoques.',
            ],
          },
          {
            id: 'tratamientos-prescripcion',
            heading: 'Tratamientos farmacológicos de prescripción',
            paragraphs: [
              'Existen tratamientos de prescripción que actúan sobre la respuesta eréctil o sobre una condición concreta identificada en la evaluación. Requieren valorar antecedentes, posibles efectos adversos e interacciones. No deben comprarse ni utilizarse sin supervisión, y esta guía no ofrece dosis, pautas ni recomendaciones de productos.',
            ],
          },
          {
            id: 'enfoques-no-farmacologicos',
            heading: 'Enfoques no farmacológicos',
            paragraphs: [
              'Algunos dispositivos médicos pueden facilitar una erección mediante mecanismos físicos. Su idoneidad depende de la destreza, la comodidad, las expectativas y ciertas condiciones de salud. Una explicación profesional permite conocer el uso correcto, las limitaciones y cuándo no resultan apropiados.',
            ],
          },
          {
            id: 'intervenciones-especializadas',
            heading: 'Intervenciones especializadas',
            paragraphs: [
              'En casos seleccionados, urología puede valorar procedimientos locales o soluciones quirúrgicas cuando otras alternativas no son adecuadas o no han dado resultado. Son decisiones individualizadas que requieren explicar beneficios, riesgos, reversibilidad y cuidados posteriores. La publicidad o los testimonios no sustituyen esa evaluación.',
            ],
          },
        ],
      },
      {
        id: 'diferencias-opciones-tratamiento',
        heading: 'Diferencias entre las opciones de tratamiento',
        paragraphs: [
          'Las alternativas se diferencian por su objetivo, grado de intervención y condiciones de uso. La siguiente tabla resume qué suele valorarse, sin establecer cuál es la mejor opción para una persona concreta.',
        ],
        table: {
          columns: ['Enfoque', 'Descripción general', 'Aspectos que se valoran'],
          rows: [
            { approach: 'Hábitos y factores modificables', description: 'Medidas orientadas a la salud vascular, metabólica, el sueño y el consumo de sustancias.', considerations: 'Situación de partida, objetivos realistas, seguridad y capacidad de mantener los cambios.' },
            { approach: 'Apoyo psicológico', description: 'Trabajo sobre ansiedad, estrés, expectativas, estado de ánimo o comunicación en la pareja.', considerations: 'Factores emocionales y relacionales, preferencias y posible combinación con otros enfoques.' },
            { approach: 'Tratamientos farmacológicos', description: 'Opciones de prescripción que pueden facilitar la respuesta eréctil o tratar una causa concreta.', considerations: 'Evaluación médica, interacciones, contraindicaciones, efectos adversos y objetivos del tratamiento.' },
            { approach: 'Dispositivos médicos', description: 'Alternativas que emplean un mecanismo físico y no dependen de un tratamiento oral.', considerations: 'Idoneidad, comodidad, aprendizaje, limitaciones y condiciones que desaconsejen su uso.' },
            { approach: 'Intervenciones especializadas', description: 'Procedimientos reservados para situaciones seleccionadas tras una valoración urológica.', considerations: 'Causa probable, respuesta previa, riesgos, expectativas y seguimiento especializado.' },
          ],
        },
      },
      {
        id: 'cuando-consultar',
        heading: 'Cuándo conviene consultar',
        paragraphs: [
          'Conviene pedir cita cuando la dificultad se repite, persiste durante varias semanas, genera malestar, afecta a la relación o aparece junto con otros cambios sexuales. También es razonable consultar si comenzó tras una intervención, una lesión o un cambio de tratamiento, o si existen diabetes, enfermedad cardiovascular u otros antecedentes relevantes.',
          'No es necesario esperar a que el problema sea completo ni cumplir una frecuencia exacta. Una consulta temprana puede aclarar dudas, revisar factores de salud y reducir la tendencia a probar soluciones por cuenta propia. Llevar una lista de tratamientos y anotar desde cuándo ocurre, en qué situaciones y qué otros síntomas existen puede facilitar la conversación.',
          'Los síntomas urgentes requieren otro nivel de atención. El dolor en el pecho, la dificultad respiratoria intensa, el desmayo o una erección dolorosa y prolongada deben valorarse de inmediato. Si no sabes si una situación es urgente, contacta con los servicios sanitarios disponibles en tu zona.',
        ],
      },
    ],
    faq: [
      { question: '¿Qué es la disfunción eréctil?', answer: 'Es la dificultad recurrente para conseguir o mantener una erección suficiente para una actividad sexual satisfactoria. Puede ser parcial o variar según el momento; la persistencia y el impacto ayudan a diferenciarla de una experiencia ocasional.' },
      { question: '¿Cuáles son sus causas más frecuentes?', answer: 'Puede relacionarse con factores vasculares, metabólicos, neurológicos, hormonales, emocionales, relacionales o con algunos tratamientos y sustancias. Es habitual que intervenga más de un factor, por lo que la causa no debe asumirse sin evaluación.' },
      { question: '¿El estrés puede influir en la función eréctil?', answer: 'Sí. El estrés y la ansiedad pueden interferir con la respuesta sexual y crear preocupación anticipada. Esto no excluye factores físicos: ambos componentes pueden coexistir y abordarse de forma conjunta.' },
      { question: '¿Qué relación existe con la salud cardiovascular?', answer: 'La función eréctil y la salud cardiovascular dependen en parte del buen estado de los vasos sanguíneos y comparten factores de riesgo. Una dificultad persistente no diagnostica una enfermedad cardiaca, pero puede justificar una revisión del riesgo global.' },
      { question: '¿Cómo se evalúa la disfunción eréctil?', answer: 'La evaluación integra la historia médica, sexual y emocional, los tratamientos utilizados y una exploración orientada. Según el caso, puede incluir análisis u otras pruebas. No existe una única prueba ni un cuestionario que determine por sí solo la causa.' },
      { question: '¿Qué profesionales pueden ayudar?', answer: 'Atención primaria puede realizar la primera valoración y coordinar pruebas o derivaciones. Urología estudia los casos que necesitan evaluación especializada. Según los factores detectados, también pueden participar otras especialidades y profesionales de salud mental o sexología clínica.' },
      { question: '¿Existen diferentes opciones de tratamiento?', answer: 'Sí. Pueden abordarse condiciones de salud, hábitos, factores psicológicos y la función eréctil con opciones de prescripción, dispositivos o intervenciones especializadas. La elección depende de la evaluación, las preferencias, la seguridad y los objetivos individuales.' },
    ],
    conclusion: {
      paragraphs: [
        'La disfunción eréctil puede tener componentes físicos, emocionales y contextuales, y un episodio aislado no equivale a un diagnóstico. Cuando la dificultad persiste, la evaluación clínica ayuda a revisar la salud general, identificar factores que puedan tratarse y elegir un enfoque proporcionado.',
        {
          beforeBrand: '',
          afterBrand: ' ofrece este contenido con fines educativos. Las opciones abarcan desde el cuidado de condiciones subyacentes y los hábitos hasta el apoyo psicológico, los tratamientos de prescripción, los dispositivos y las intervenciones especializadas. La decisión debe ser individual y supervisada; evitar la automedicación forma parte de un abordaje seguro.',
        },
      ],
      link: { href: '/salud-sexual-masculina', label: 'Consultar la guía de salud sexual masculina', description: 'Amplía el contexto sobre bienestar sexual, cambios frecuentes y recursos educativos.' },
    },
    internalLinks: [
      { href: '/problemas-de-ereccion', label: 'Qué es la disfunción eréctil', description: 'Una explicación breve para diferenciar un cambio ocasional de una dificultad persistente.' },
      { href: '/guias/cuando-consultar-al-urologo', label: 'Cuándo consultar al urólogo', description: 'Señales para solicitar una valoración y cómo preparar la primera consulta.' },
      { href: '/guias/salud-cardiovascular-masculina', label: 'Salud cardiovascular masculina', description: 'Cómo se relacionan la circulación, los factores de riesgo y la salud sexual.' },
    ],
    relatedProductSlugs: [],
    sources: [
      { href: 'https://www.niddk.nih.gov/health-information/urologic-diseases/erectile-dysfunction', label: 'National Institute of Diabetes and Digestive and Kidney Diseases: Erectile Dysfunction' },
      { href: 'https://uroweb.org/guidelines/sexual-and-reproductive-health/chapter/management-of-erectile-dysfunction', label: 'European Association of Urology: Management of Erectile Dysfunction' },
      { href: 'https://medlineplus.gov/spanish/erectiledysfunction.html', label: 'MedlinePlus en español: Disfunción eréctil' },
    ],
    publishedAt: '2026-11-22',
    updatedAt: '2026-11-22',
  },
  {
    title: 'Sildenafilo: qué es, cómo funciona y qué debes saber',
    slug: 'sildenafilo-que-es-como-funciona',
    category: 'Medicamentos y seguridad',
    metaTitle: 'Sildenafilo: qué es y cómo funciona | saludonnet',
    metaDescription: 'Descubre qué es el sildenafilo, cómo actúa en el organismo, sus precauciones y qué debes saber sobre su seguridad.',
    summary: 'Una explicación educativa sobre su mecanismo, sus usos médicos reconocidos, las precauciones esenciales y el lugar que ocupa entre otros enfoques terapéuticos.',
    featuredImage: {
      src: '/images/blog/sildenafilo-que-es-saludonnet.webp',
      alt: 'Médico explicando a un paciente adulto información sobre circulación y sildenafilo',
      width: 1200,
      height: 630,
    },
    introduction: [{
      beforeBrand: 'El sildenafilo es un medicamento que facilita determinadas respuestas de los vasos sanguíneos y se utiliza, en contextos clínicos distintos, para la disfunción eréctil y la hipertensión arterial pulmonar. No aumenta el deseo ni provoca por sí solo una erección. En esta guía educativa de ',
      afterBrand: ' explicamos su mecanismo, sus usos reconocidos, las precauciones más importantes y por qué la valoración profesional debe preceder a cualquier decisión sobre el tratamiento.',
    }],
    content: [
      {
        id: 'que-es-sildenafilo',
        heading: '¿Qué es el sildenafilo?',
        paragraphs: [
          'El sildenafilo es un principio activo perteneciente al grupo de los inhibidores de la fosfodiesterasa tipo 5, conocidos como inhibidores de la PDE5. Esa clasificación describe la enzima sobre la que actúa, no una marca concreta. Puede encontrarse en medicamentos con nombres comerciales, presentaciones e indicaciones diferentes, por lo que identificar solo el principio activo no basta para saber cómo debe utilizarse una presentación determinada.',
          'En el contexto de la disfunción eréctil, la ficha técnica española consultada en CIMA lo sitúa como tratamiento para hombres adultos que no consiguen obtener o mantener una erección suficiente para una actividad sexual satisfactoria. También aclara una idea esencial: para que el medicamento ejerza su efecto en este contexto debe existir estimulación sexual. No funciona como un estimulante del deseo, no inicia una respuesta sexual al margen del contexto y no corrige automáticamente la causa de la dificultad.',
          'El mismo principio activo tiene además un uso médico en la hipertensión arterial pulmonar, una enfermedad que afecta a la presión en los vasos de los pulmones. Esa indicación emplea medicamentos y esquemas clínicos propios, bajo control especializado. Compartir principio activo no convierte las presentaciones en intercambiables ni permite trasladar instrucciones de una indicación a otra. La indicación, la formulación, los antecedentes y el seguimiento forman parte de la decisión médica.',
          'Su condición de medicamento implica que el beneficio esperado debe valorarse junto con los riesgos y no solo a partir del nombre del principio activo. La información oficial, el motivo clínico y la situación de la persona son inseparables al interpretar para qué sirve y qué precauciones requiere.',
        ],
      },
      {
        id: 'como-funciona-sildenafilo',
        heading: '¿Cómo funciona el sildenafilo?',
        paragraphs: [
          'Durante una respuesta sexual normal, las señales nerviosas favorecen la liberación de óxido nítrico en los tejidos. Esa señal aumenta una molécula mensajera llamada GMP cíclico, o GMPc. El GMPc ayuda a relajar el músculo liso de los vasos y facilita que entre más sangre. Otra enzima, la PDE5, participa después en la degradación de ese mensajero y contribuye a que la señal se reduzca.',
          'El sildenafilo inhibe de manera selectiva la PDE5. Expresado de forma sencilla, hace que la señal de relajación mediada por GMPc pueda mantenerse mejor cuando el organismo ya la ha iniciado. De este modo puede favorecer el flujo sanguíneo necesario para la respuesta eréctil. No genera por sí mismo la señal inicial, de ahí que la estimulación sexual siga siendo necesaria y que una expectativa de “erección automática” no describa su mecanismo real.',
          'Este efecto vascular también explica por qué puede influir en la tensión arterial y por qué ciertas combinaciones son peligrosas. Si otra sustancia incrementa intensamente la misma vía vasodilatadora, la presión puede descender de forma imprevisible. Comprender el mecanismo no sirve para ajustar el tratamiento por cuenta propia: sirve para entender por qué el profesional necesita conocer enfermedades, síntomas cardiovasculares y todos los medicamentos o sustancias utilizados.',
        ],
        image: {
          src: '/images/blog/como-funciona-sildenafilo.webp',
          alt: 'Ilustración educativa de la señal nerviosa, la inhibición de PDE5 y el aumento del flujo sanguíneo',
          width: 800,
          height: 500,
          caption: 'El sildenafilo refuerza una vía vascular que el organismo activa; no sustituye la estimulación sexual ni crea deseo.',
        },
      },
      {
        id: 'para-que-se-utiliza',
        heading: '¿Para qué se utiliza?',
        paragraphs: [
          'Uno de sus usos médicos reconocidos es la disfunción eréctil en hombres adultos. En ese marco, el objetivo es facilitar una respuesta eréctil cuando existe estimulación, no aumentar la libido ni resolver por sí solo problemas de relación, ansiedad, alteraciones hormonales o enfermedades vasculares. Cuando alguno de esos factores está presente, puede necesitar un abordaje paralelo o diferente.',
          'El otro gran contexto es la hipertensión arterial pulmonar. Allí la finalidad es relajar los vasos pulmonares y favorecer el flujo de sangre a través de los pulmones, con el objetivo clínico de mejorar parámetros como la capacidad de ejercicio en determinados pacientes. Es una enfermedad distinta, atendida por equipos con experiencia específica, y su tratamiento no debe confundirse con el empleado para la función eréctil.',
          'Hablar de “sildenafilo” sin indicar el motivo de uso puede ocultar diferencias decisivas. La valoración profesional debe confirmar la indicación, revisar si el beneficio esperado compensa los riesgos y seleccionar un medicamento autorizado apropiado para ese escenario. Este artículo explica conceptos generales y no ofrece pautas de administración, equivalencias entre presentaciones ni instrucciones para cambiar un tratamiento.',
        ],
      },
      {
        id: 'sildenafilo-disfuncion-erectil',
        heading: 'Sildenafilo y disfunción eréctil',
        paragraphs: [
          'La disfunción eréctil es una dificultad recurrente para conseguir o mantener una erección suficiente para una actividad sexual satisfactoria. Puede asociarse con factores vasculares, metabólicos, neurológicos, hormonales, emocionales o relacionales, y es frecuente que varios coincidan. El sildenafilo actúa sobre una parte de la respuesta física, pero su posible utilidad no identifica la causa ni reemplaza la evaluación.',
          {
            beforeLink: 'Para comprender cómo se estudian esas causas y qué otros grupos de tratamiento existen, puedes consultar nuestra ',
            link: { href: '/blog/disfuncion-erectil-causas-evaluacion-tratamiento', label: 'guía sobre disfunción eréctil, evaluación y opciones de tratamiento' },
            afterLink: '. Esa visión más amplia ayuda a situar el medicamento dentro de un plan individual, en lugar de tratarlo como una respuesta aislada para cualquier dificultad sexual.',
          },
          'Las guías de la Asociación Europea de Urología incluyen los inhibidores de la PDE5 entre las opciones farmacológicas de primera línea para muchos pacientes con disfunción eréctil, pero también recomiendan atender los factores de riesgo, los hábitos, el contexto psicológico y las preferencias. “Primera línea” no significa apropiado para todas las personas: siguen siendo necesarias la evaluación cardiovascular, la revisión de interacciones y una conversación realista sobre objetivos y seguimiento.',
        ],
      },
      {
        id: 'precauciones-contraindicaciones',
        heading: 'Precauciones y contraindicaciones',
        paragraphs: [
          'La combinación más importante que debe evitarse es la del sildenafilo con nitratos o donantes de óxido nítrico, incluidos los nitritos de uso recreativo conocidos como “poppers”. Ambos actúan sobre vías que reducen la presión arterial y juntos pueden provocar una bajada peligrosa. La asociación con riociguat, utilizado en determinadas formas de hipertensión pulmonar, también está contraindicada por el riesgo de hipotensión sintomática.',
          'La historia cardiovascular importa porque la actividad sexual supone un esfuerzo físico y porque el sildenafilo tiene un efecto vasodilatador. La ficha técnica recomienda valorar el estado cardiovascular antes del tratamiento. Ante angina inestable, insuficiencia cardiaca grave, hipotensión marcada, un infarto o ictus reciente u otras situaciones de riesgo, el profesional debe determinar tanto la seguridad de la actividad sexual como la del medicamento. El dolor torácico, el desmayo o la falta de aire intensa requieren atención urgente, no una nueva toma ni un ajuste improvisado.',
          'También deben revisarse los antecedentes de pérdida visual por neuropatía óptica isquémica, ciertas enfermedades hereditarias de la retina, enfermedad hepática o renal, deformidades anatómicas del pene y trastornos que predisponen a erecciones prolongadas. Algunos medicamentos para la próstata o la tensión, determinados antifúngicos, antibióticos, antivirales y otros tratamientos pueden modificar el efecto o la concentración del sildenafilo. Esto no autoriza a suspenderlos: exige aportar una lista completa al médico o farmacéutico.',
          'La revisión debe incluir también el consumo de alcohol y de otras sustancias. Un consumo elevado de alcohol puede empeorar el mareo y la propia dificultad eréctil, mientras que otras sustancias pueden añadir interacciones o riesgos propios. Si una persona usa nitratos de rescate, debe comunicarlo expresamente: ante una urgencia, el equipo sanitario necesita saber que ha tomado sildenafilo para elegir con seguridad la atención adecuada.',
          'No se recomienda combinar por iniciativa propia diferentes inhibidores de la PDE5 ni otros tratamientos para la erección. Tampoco es seguro utilizar una presentación ajena, un producto de origen incierto o un medicamento sin identificar. La evaluación individual sirve para confirmar la procedencia autorizada, detectar contraindicaciones y acordar qué seguimiento es necesario. Ninguna experiencia de otra persona sustituye esa revisión.',
        ],
        image: {
          src: '/images/blog/seguridad-sildenafilo.webp',
          alt: 'Profesional sanitaria revisando medicamentos y seguridad cardiovascular con un paciente adulto',
          width: 800,
          height: 500,
          caption: 'Revisar antecedentes, tensión arterial y tratamientos concomitantes ayuda a detectar interacciones y situaciones de riesgo.',
        },
      },
      {
        id: 'efectos-secundarios',
        heading: 'Posibles efectos secundarios',
        paragraphs: [
          'Como cualquier medicamento, el sildenafilo puede causar efectos secundarios, aunque no todas las personas los presentan. La información oficial española recoge entre los comunicados con mayor frecuencia el dolor de cabeza, el enrojecimiento o sensación de calor, la indigestión, la congestión nasal, el mareo, las náuseas y algunos cambios visuales transitorios, como visión borrosa o alteración en la percepción de los colores. La intensidad, la duración y el contexto determinan si es necesaria una consulta.',
          'Un efecto molesto, persistente o inesperado debe comentarse con un profesional. Conducir o manejar maquinaria no es prudente si aparecen mareo o alteraciones visuales. Tampoco debe intentarse “compensar” un efecto cambiando cantidades, mezclando productos o añadiendo otros tratamientos. La ficha del medicamento concreto y la orientación recibida son las referencias adecuadas, porque los excipientes y las presentaciones pueden variar.',
          'Algunos síntomas requieren atención inmediata: dolor torácico, desmayo, dificultad respiratoria o signos de reacción alérgica grave; pérdida repentina de visión o audición; y una erección dolorosa o que se prolonga durante varias horas. Estas reacciones son poco frecuentes o raras, pero retrasar la valoración puede tener consecuencias. En España, las sospechas de reacciones adversas también pueden notificarse al Sistema Español de Farmacovigilancia, sin sustituir la asistencia necesaria.',
        ],
      },
      {
        id: 'diferencias-otros-enfoques',
        heading: 'Diferencias entre sildenafilo y otros enfoques terapéuticos',
        paragraphs: [
          'El sildenafilo es una opción farmacológica dirigida a facilitar la respuesta vascular, no una solución universal. Otros enfoques actúan sobre causas, hábitos, emociones o mecanismos diferentes. La comparación siguiente es educativa: no establece una jerarquía ni permite elegir tratamiento sin conocer la historia clínica.',
        ],
        table: {
          columns: ['Enfoque', 'Qué aborda', 'Qué debe valorarse'],
          rows: [
            { approach: 'Sildenafilo y otros inhibidores de PDE5', description: 'Favorecen la vía vascular de la respuesta eréctil cuando existe estimulación sexual.', considerations: 'Estado cardiovascular, interacciones, contraindicaciones, tolerabilidad y objetivos individuales.' },
            { approach: 'Salud general y factores de riesgo', description: 'Trabaja sobre tabaquismo, actividad física, sueño y condiciones vasculares o metabólicas.', considerations: 'Causas presentes, seguridad, objetivos realistas y seguimiento a medio plazo.' },
            { approach: 'Apoyo psicológico o psicosexual', description: 'Aborda ansiedad, presión por el rendimiento, estado de ánimo y comunicación.', considerations: 'Factores emocionales o relacionales y posible combinación con atención médica.' },
            { approach: 'Dispositivos de vacío', description: 'Emplean un mecanismo físico para facilitar la entrada de sangre y mantener la erección.', considerations: 'Aprendizaje, comodidad, contraindicaciones y preferencias de la persona o pareja.' },
            { approach: 'Tratamientos locales o intervenciones', description: 'Incluyen opciones administradas localmente y procedimientos especializados.', considerations: 'Indicación urológica, grado de invasividad, beneficios, riesgos y respuesta previa.' },
          ],
        },
      },
    ],
    faq: [
      { question: '¿El sildenafilo aumenta el deseo sexual?', answer: 'No. Actúa sobre una vía vascular y necesita que exista estimulación sexual. No aumenta directamente la libido ni resuelve por sí solo las causas emocionales, hormonales o relacionales que puedan influir en el deseo.' },
      { question: '¿Produce una erección automática?', answer: 'No. Su mecanismo refuerza una señal que el organismo inicia durante la estimulación. Sin esa señal, no debe esperarse una erección automática ni continua.' },
      { question: '¿Sildenafilo y Viagra son exactamente lo mismo?', answer: 'Sildenafilo es el principio activo y Viagra es una marca. Existen otras presentaciones autorizadas, con diferencias de formato y excipientes. La equivalencia y el uso de cada medicamento deben confirmarse mediante su ficha y la indicación profesional.' },
      { question: '¿Por qué no puede combinarse con nitratos?', answer: 'Porque ambos potencian una vía vasodilatadora y la tensión arterial puede descender de forma peligrosa. La contraindicación incluye los nitratos prescritos y los nitritos de uso recreativo.' },
      { question: '¿Puede utilizarse si existe una enfermedad cardiovascular?', answer: 'Depende del diagnóstico, la estabilidad clínica, los tratamientos utilizados y si la actividad sexual es segura. El estado cardiovascular debe valorarse individualmente antes de considerar el medicamento.' },
      { question: '¿Qué diferencia hay entre su uso para la erección y para la hipertensión pulmonar?', answer: 'Son indicaciones distintas, con medicamentos, formulaciones, objetivos y seguimiento propios. Una presentación o pauta de un contexto no debe trasladarse al otro.' },
      { question: '¿Cuándo requieren atención urgente los efectos adversos?', answer: 'Ante dolor torácico, desmayo, dificultad respiratoria grave, reacción alérgica, pérdida repentina de visión o audición, o una erección dolorosa y prolongada debe buscarse atención inmediata.' },
    ],
    conclusion: {
      paragraphs: [
        'El sildenafilo inhibe la PDE5 y puede facilitar una respuesta vascular que ya ha sido activada por la estimulación sexual. Tiene usos médicos reconocidos en la disfunción eréctil y la hipertensión arterial pulmonar, pero cada indicación exige medicamentos y controles específicos. No aumenta el deseo, no diagnostica la causa de una dificultad y no es adecuado para todo el mundo.',
        {
          beforeBrand: '',
          afterBrand: ' publica esta información con finalidad educativa. La revisión de antecedentes cardiovasculares, tratamientos, posibles interacciones y síntomas de alarma permite tomar decisiones informadas y reducir riesgos. Si el sildenafilo se está valorando, la conversación debe producirse con un médico o farmacéutico y apoyarse en la ficha oficial del medicamento concreto, no en recomendaciones ajenas ni en la automedicación.',
        },
      ],
      link: { href: '/salud-sexual-masculina', label: 'Consultar la guía de salud sexual masculina', description: 'Amplía el contexto sobre función sexual, bienestar general y cuándo solicitar una valoración.' },
    },
    internalLinks: [
      { href: '/blog/disfuncion-erectil-causas-evaluacion-tratamiento', label: 'Disfunción eréctil: causas, evaluación y tratamiento', description: 'Una visión completa de la evaluación clínica y de los distintos enfoques terapéuticos.' },
      { href: '/problemas-de-ereccion', label: 'Qué son los problemas de erección', description: 'Conceptos básicos para distinguir un episodio ocasional de una dificultad persistente.' },
      { href: '/sildenafilo', label: 'Información general sobre sildenafilo', description: 'Recurso complementario sobre identidad, seguridad y supervisión sanitaria.' },
      { href: '/salud-sexual-masculina', label: 'Guía de salud sexual masculina', description: 'Información sobre bienestar, prevención y motivos para consultar.' },
    ],
    sources: [
      { href: 'https://cima.aemps.es/cima/pdfs/es/ft/80115/FT_80115.pdf', label: 'CIMA/AEMPS: ficha técnica de sildenafilo cinfa' },
      { href: 'https://cima.aemps.es/cima/dochtml/ft/05318003/FT_05318003.html', label: 'CIMA/AEMPS: ficha técnica de Revatio' },
      { href: 'https://uroweb.org/guidelines/sexual-and-reproductive-health/chapter/management-of-erectile-dysfunction', label: 'European Association of Urology: Management of Erectile Dysfunction' },
      { href: 'https://medlineplus.gov/spanish/druginfo/meds/a699015-es.html', label: 'MedlinePlus en español: Sildenafilo' },
      { href: 'https://www.nhs.uk/medicines/sildenafil-viagra/', label: 'NHS: Sildenafil (Viagra)' },
    ],
    publishedAt: '2026-11-22',
    updatedAt: '2026-11-22',
  },
  ...orderedBatchBlogArticles,
  draftPartnerArticle,
];

export function blogArticleBySlug(slug: string) {
  return blogArticles.find(article => article.slug === slug);
}
