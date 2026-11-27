export type ApprovedGuide = {
  slug: string;
  path: `/guias/${string}`;
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[] }[];
  faqs: { question: string; answer: string }[];
  sources: { label: string; href: string }[];
  relatedLinks: { label: string; href: string; description: string }[];
  note: { title: string; text: string };
};

export const approvedGuides: ApprovedGuide[] = [
  {
    slug: 'causas-de-la-disfuncion-erectil',
    path: '/guias/causas-de-la-disfuncion-erectil',
    eyebrow: 'DISFUNCIÓN ERÉCTIL',
    title: 'Causas de la disfunción eréctil',
    lead: 'La disfunción eréctil puede relacionarse con factores físicos, emocionales, relacionales o farmacológicos. A menudo interviene más de uno, por lo que una evaluación individual resulta más útil que intentar deducir la causa por un solo síntoma.',
    image: '/images/people/hombre-reflexion-salud-sexual.webp',
    imageAlt: 'Hombre adulto reflexionando sobre un cambio persistente en su salud',
    sections: [
      { heading: 'Factores físicos que pueden influir', paragraphs: ['La respuesta eréctil depende de la coordinación entre el cerebro, los nervios, las hormonas y los vasos sanguíneos. La diabetes, la hipertensión, determinadas enfermedades cardiovasculares o neurológicas y algunas alteraciones hormonales pueden interferir en ese proceso.', 'El consumo de tabaco, el alcohol y otros factores que afectan a la circulación o al sistema nervioso también pueden formar parte del contexto. Su presencia no confirma por sí sola una causa concreta.'] },
      { heading: 'Medicamentos, emociones y contexto', paragraphs: ['Algunos tratamientos pueden influir en la función sexual. Si el cambio coincide con el inicio o ajuste de un medicamento, conviene comentarlo con quien lo prescribió o con un profesional farmacéutico, sin suspenderlo por cuenta propia.', 'El estrés, la ansiedad, la depresión, la presión ante el encuentro sexual y las dificultades en la relación también pueden intervenir. Los factores físicos y emocionales no son excluyentes y pueden reforzarse entre sí.'] },
      { heading: 'Por qué importa la valoración profesional', paragraphs: ['Una valoración permite revisar el inicio y la frecuencia del problema, los antecedentes, la medicación habitual y otros síntomas. El profesional decide si se necesitan exploración, análisis u otras pruebas.', 'Identificar el contexto ayuda a abordar la causa probable y a evitar tratamientos inadecuados o interacciones. No existe una única prueba ni una explicación universal para todas las personas.'] },
    ],
    faqs: [
      { question: '¿La disfunción eréctil siempre tiene una causa física?', answer: 'No. Pueden intervenir causas físicas, emocionales, relacionales o una combinación de varias. Una evaluación individual ayuda a orientar el origen.' },
      { question: '¿Un medicamento puede influir en la función eréctil?', answer: 'Algunos medicamentos pueden influir. No los suspendas por tu cuenta: comenta el cambio con el profesional que los indicó o con un farmacéutico.' },
      { question: '¿Se puede conocer la causa solo por los síntomas?', answer: 'Los síntomas generales no suelen bastar. Los antecedentes, los tratamientos en uso y, cuando proceda, la exploración o las pruebas ayudan a completar la valoración.' },
    ],
    sources: [{ label: 'MedlinePlus: problemas de erección y causas', href: 'https://medlineplus.gov/spanish/ency/article/007617.htm' }],
    relatedLinks: [
      { label: 'Disfunción eréctil: causas, evaluación y tratamiento', href: '/blog/disfuncion-erectil-causas-evaluacion-tratamiento', description: 'Una explicación amplia sobre la valoración y las opciones de atención.' },
      { label: 'Qué es la disfunción eréctil', href: '/problemas-de-ereccion', description: 'Definición y contexto general.' },
      { label: 'Cuándo consultar al urólogo', href: '/guias/cuando-consultar-al-urologo', description: 'Señales para solicitar una valoración.' },
      { label: 'Salud cardiovascular masculina', href: '/guias/salud-cardiovascular-masculina', description: 'Circulación, factores de riesgo y revisiones.' },
    ],
    note: { title: 'No suspendas un tratamiento por tu cuenta', text: 'Si sospechas que un medicamento influye en tus síntomas, consulta con el profesional que lo indicó o con un farmacéutico antes de modificarlo.' },
  },
  {
    slug: 'cuando-consultar-al-urologo',
    path: '/guias/cuando-consultar-al-urologo',
    eyebrow: 'VALORACIÓN PROFESIONAL',
    title: 'Cuándo consultar al urólogo',
    lead: 'Una dificultad ocasional no siempre indica una enfermedad. Si el cambio se repite, persiste, preocupa o se acompaña de otros síntomas, una consulta permite revisar las posibles causas y decidir si hace falta atención urológica u otra valoración sanitaria.',
    image: '/images/editorial/informacion-salud-tablet.webp',
    imageAlt: 'Persona adulta consultando información sanitaria antes de una cita',
    sections: [
      { heading: 'Cambios persistentes o que afectan al bienestar', paragraphs: ['Conviene pedir una valoración cuando la dificultad para conseguir o mantener una erección se repite, afecta a la vida sexual o genera preocupación. También es razonable consultar si hay cambios en el deseo, dolor, alteraciones urinarias u otros síntomas que quieras aclarar.', 'La primera consulta puede realizarse con atención primaria, que revisará el contexto general y podrá indicar una derivación a urología u otra especialidad cuando resulte apropiado.'] },
      { heading: 'Cómo preparar la consulta', paragraphs: ['Puede ser útil anotar cuándo empezó el cambio, con qué frecuencia ocurre, si existen erecciones espontáneas y qué medicamentos, suplementos o productos se utilizan. Incluye enfermedades conocidas y cualquier cambio reciente de tratamiento.', 'Esta información permite aprovechar mejor la consulta. No es necesario autodiagnosticarse ni elegir una solución antes de conocer la valoración.'] },
      { heading: 'Cuándo buscar atención urgente', paragraphs: ['El dolor torácico u otros síntomas que puedan indicar una urgencia requieren atención inmediata. Una erección dolorosa que dura más de cuatro horas también necesita asistencia urgente.', 'La urgencia no sustituye la revisión posterior de la causa. Si tienes dudas sobre la gravedad de un síntoma, utiliza los servicios sanitarios disponibles en tu zona.'] },
    ],
    faqs: [
      { question: '¿Tengo que esperar a que la dificultad sea completa?', answer: 'No. Puedes consultar si el cambio se repite, te preocupa o afecta a tu bienestar, aunque no ocurra en todos los encuentros.' },
      { question: '¿La primera consulta debe ser siempre con urología?', answer: 'No necesariamente. Atención primaria puede realizar una valoración inicial y decidir si conviene derivar a urología u otra especialidad.' },
      { question: '¿Qué información conviene llevar?', answer: 'Anota el inicio y la frecuencia del problema, otros síntomas, antecedentes y la lista de medicamentos, suplementos o productos que utilizas.' },
    ],
    sources: [{ label: 'MedlinePlus: problemas de erección y consulta profesional', href: 'https://medlineplus.gov/spanish/ency/article/007617.htm' }],
    relatedLinks: [
      { label: 'Qué es la disfunción eréctil', href: '/problemas-de-ereccion', description: 'Concepto y contexto general.' },
      { label: 'Causas de la disfunción eréctil', href: '/guias/causas-de-la-disfuncion-erectil', description: 'Factores físicos, emocionales y farmacológicos.' },
      { label: 'Salud sexual masculina', href: '/salud-sexual-masculina', description: 'Información general y recursos.' },
    ],
    note: { title: 'Ante una urgencia', text: 'Busca atención inmediata ante dolor torácico o una erección dolorosa de más de cuatro horas. Esta guía no sustituye la evaluación sanitaria.' },
  },
  {
    slug: 'salud-cardiovascular-masculina',
    path: '/guias/salud-cardiovascular-masculina',
    eyebrow: 'SALUD GENERAL',
    title: 'Salud cardiovascular masculina',
    lead: 'La salud cardiovascular masculina depende del estado del corazón y los vasos sanguíneos. La circulación también participa en la respuesta eréctil, por lo que los cambios persistentes merecen una revisión del contexto general de salud.',
    image: '/images/wellness/hombre-bienestar-paseo.webp',
    imageAlt: 'Hombre adulto caminando como parte del cuidado de su salud cardiovascular',
    sections: [
      { heading: 'Circulación y salud sexual', paragraphs: ['La erección necesita un flujo sanguíneo adecuado. Por eso, algunas alteraciones vasculares pueden influir tanto en la salud cardiovascular como en la función eréctil, aunque una dificultad sexual aislada no permite diagnosticar una enfermedad del corazón.', 'Cuando el cambio persiste, una consulta puede ayudar a revisar la tensión arterial, la diabetes, el tabaco, los antecedentes y otros factores relevantes.'] },
      { heading: 'Factores que conviene revisar', paragraphs: ['La hipertensión, la diabetes, el colesterol elevado, el tabaquismo, el sedentarismo y los antecedentes familiares forman parte de la valoración cardiovascular habitual. Su importancia depende de la situación individual.', 'Mantener actividad física adecuada, una alimentación equilibrada, evitar el tabaco y seguir los controles recomendados favorece la salud general. Estas medidas no sustituyen el diagnóstico ni el tratamiento profesional.'] },
      { heading: 'La consulta como medida preventiva', paragraphs: ['Las revisiones permiten valorar el riesgo global y acordar objetivos realistas. Si ya existe una enfermedad cardiovascular o se utilizan medicamentos, conviene mencionarlo antes de considerar cualquier tratamiento relacionado con la función eréctil.', 'No combines medicamentos por tu cuenta. Algunas interacciones pueden producir bajadas importantes de la tensión arterial y necesitan una comprobación profesional.'] },
    ],
    faqs: [
      { question: '¿Una dificultad de erección confirma una enfermedad cardiovascular?', answer: 'No. Puede tener causas diversas. Si persiste, una valoración permite revisar la salud cardiovascular y otros posibles factores sin asumir un diagnóstico.' },
      { question: '¿Qué datos suelen revisarse?', answer: 'Según el caso, pueden revisarse la tensión arterial, la diabetes, el colesterol, el tabaco, los antecedentes familiares y los medicamentos habituales.' },
      { question: '¿Los hábitos saludables sustituyen una consulta?', answer: 'No. Favorecen la salud general, pero no identifican por sí solos la causa de un síntoma ni sustituyen el seguimiento indicado.' },
    ],
    sources: [{ label: 'MedlinePlus: disfunción eréctil y problemas de salud relacionados', href: 'https://medlineplus.gov/spanish/erectiledysfunction.html' }],
    relatedLinks: [
      { label: 'Problemas de erección a partir de los 50 años', href: '/blog/problemas-ereccion-50-anos', description: 'Factores de salud frecuentes en la mediana edad.' },
      { label: 'Hábitos que apoyan la salud vascular y sexual', href: '/blog/como-mejorar-la-ereccion-habitos-consejos', description: 'Actividad física, descanso y otras medidas con expectativas realistas.' },
      { label: 'Salud sexual masculina', href: '/salud-sexual-masculina', description: 'Visión general de la salud sexual.' },
      { label: 'Causas de la disfunción eréctil', href: '/guias/causas-de-la-disfuncion-erectil', description: 'Factores que pueden intervenir.' },
      { label: 'Cuándo consultar al urólogo', href: '/guias/cuando-consultar-al-urologo', description: 'Cuándo solicitar una valoración.' },
    ],
    note: { title: 'Dolor torácico u otros síntomas urgentes', text: 'Busca atención inmediata ante síntomas que puedan indicar una urgencia cardiovascular. No utilices esta información para retrasar la asistencia.' },
  },
  {
    slug: 'efectos-secundarios-de-medicamentos',
    path: '/guias/efectos-secundarios-de-medicamentos',
    eyebrow: 'SEGURIDAD DE MEDICAMENTOS',
    title: 'Efectos secundarios de medicamentos',
    lead: 'Los efectos secundarios de medicamentos son respuestas no deseadas que pueden aparecer durante su uso. La información relevante para cada medicamento se consulta en su prospecto y, para profesionales, en la ficha técnica oficial.',
    image: '/images/editorial/informacion-salud-tablet.webp',
    imageAlt: 'Persona adulta revisando información oficial sobre un medicamento',
    sections: [
      { heading: 'Qué información ofrece el prospecto', paragraphs: ['El prospecto recoge los efectos adversos conocidos, su frecuencia cuando está disponible y las recomendaciones para actuar. También incluye contraindicaciones, interacciones y advertencias específicas de la presentación.', 'La aparición de un síntoma durante el tratamiento no demuestra por sí sola que el medicamento sea la causa. Un profesional puede valorar el momento de aparición, otros tratamientos y el estado de salud.'] },
      { heading: 'Qué hacer ante una posible reacción', paragraphs: ['Revisa el prospecto y consulta con un médico o farmacéutico si te preocupa un síntoma. No suspendas ni cambies un tratamiento prescrito por tu cuenta, salvo que la información oficial o un profesional indiquen cómo actuar.', 'Ante una reacción grave o síntomas de urgencia, solicita atención inmediata. La prioridad es recibir asistencia, no completar una notificación en ese momento.'] },
      { heading: 'Cómo se comunican las sospechas', paragraphs: ['La AEMPS permite que la ciudadanía notifique sospechas de reacciones adversas mediante el sistema indicado en los prospectos. La notificación ayuda a la farmacovigilancia, pero no sustituye una consulta médica ni constituye por sí sola una confirmación causal.', 'Para identificar bien el caso conviene conservar el nombre exacto del medicamento, la presentación, el momento de uso y los demás tratamientos que se estaban tomando.'] },
    ],
    faqs: [
      { question: '¿Dónde se consultan los efectos secundarios de un medicamento?', answer: 'En el prospecto oficial dirigido a pacientes. La ficha técnica contiene información destinada a profesionales sanitarios.' },
      { question: '¿Debo suspender un medicamento si noto un síntoma?', answer: 'No lo suspendas por tu cuenta. Revisa el prospecto y consulta con un médico o farmacéutico, salvo que necesites atención urgente.' },
      { question: '¿Se puede notificar una sospecha de reacción adversa?', answer: 'Sí. La AEMPS ofrece un sistema de notificación para la ciudadanía. La notificación no sustituye la valoración sanitaria.' },
    ],
    sources: [{ label: 'AEMPS: información para notificar sospechas de reacciones adversas', href: 'https://www.aemps.gob.es/ciudadania/informacion-para-las-notificaciones-de-sospechas-de-reacciones-adversas-a-medicamentos-por-parte-de-ciudadanos/' }],
    relatedLinks: [
      { label: 'Efectos secundarios del sildenafilo', href: '/blog/efectos-secundarios-sildenafilo', description: 'Reacciones frecuentes, señales urgentes y farmacovigilancia.' },
      { label: 'Cómo verificar un medicamento en CIMA', href: '/guias/como-verificar-un-medicamento-en-cima', description: 'Localiza el prospecto y la ficha técnica.' },
      { label: 'Farmacia online autorizada España', href: '/guias/farmacia-online-autorizada-espana', description: 'Comprueba establecimientos en fuentes oficiales.' },
      { label: 'Cuándo consultar al urólogo', href: '/guias/cuando-consultar-al-urologo', description: 'Prepara una valoración de salud sexual.' },
    ],
    note: { title: 'Una reacción grave requiere atención', text: 'Solicita ayuda urgente ante síntomas graves. La consulta del prospecto o la notificación posterior no deben retrasar la asistencia.' },
  },
  {
    slug: 'como-verificar-un-medicamento-en-cima',
    path: '/guias/como-verificar-un-medicamento-en-cima',
    eyebrow: 'INFORMACIÓN OFICIAL',
    title: 'Cómo verificar un medicamento en CIMA',
    lead: 'CIMA es el Centro de Información online de Medicamentos de la AEMPS. Permite buscar medicamentos autorizados y consultar datos de sus presentaciones, prospectos y fichas técnicas sin convertir el resultado en una recomendación de uso.',
    image: '/images/editorial/informacion-salud-tablet.webp',
    imageAlt: 'Persona adulta comparando un envase con información oficial en línea',
    sections: [
      { heading: 'Buscar la identidad exacta', paragraphs: ['Entra en CIMA y busca por nombre del medicamento, principio activo, código nacional o número de registro. Compara el nombre completo, la concentración y la forma farmacéutica con los datos del envase.', 'No des por válida una coincidencia aproximada. Dos presentaciones con nombres parecidos pueden tener concentraciones, formatos o condiciones diferentes.'] },
      { heading: 'Revisar presentación y documentos', paragraphs: ['Abre el resultado que coincida con la identidad exacta y revisa sus presentaciones. El prospecto está dirigido a pacientes y recoge instrucciones, advertencias, contraindicaciones, interacciones y efectos adversos; la ficha técnica se dirige a profesionales sanitarios.', 'La ausencia de una coincidencia exacta no demuestra por sí sola el motivo. Evita completar datos desconocidos con información de otra presentación y consulta con un profesional farmacéutico.'] },
      { heading: 'Qué no confirma una búsqueda', paragraphs: ['Encontrar un medicamento en CIMA no indica que sea adecuado para una persona concreta ni sustituye una prescripción, una dispensación o una valoración clínica. La comprobación sirve para identificar información oficial.', 'CIMA tampoco sustituye la verificación del establecimiento que ofrece medicamentos por Internet. Para esa comprobación deben consultarse el logotipo común europeo y los listados oficiales correspondientes.'] },
    ],
    faqs: [
      { question: '¿Qué datos puedo usar para buscar en CIMA?', answer: 'Puedes buscar por nombre del medicamento, principio activo, código nacional o número de registro.' },
      { question: '¿Qué diferencia hay entre prospecto y ficha técnica?', answer: 'El prospecto está dirigido a pacientes; la ficha técnica contiene información científica y condiciones de uso para profesionales sanitarios.' },
      { question: '¿Aparecer en CIMA significa que un medicamento es adecuado para mí?', answer: 'No. CIMA permite identificar información oficial, pero no sustituye una valoración individual ni una prescripción cuando corresponda.' },
    ],
    sources: [{ label: 'CIMA/AEMPS: buscador oficial de medicamentos', href: 'https://cima.aemps.es/cima/' }],
    relatedLinks: [
      { label: 'Efectos secundarios de medicamentos', href: '/guias/efectos-secundarios-de-medicamentos', description: 'Cómo consultar y actuar ante una posible reacción.' },
      { label: 'Farmacia online autorizada España', href: '/guias/farmacia-online-autorizada-espana', description: 'Verifica el establecimiento por separado.' },
      { label: 'Salud sexual masculina', href: '/salud-sexual-masculina', description: 'Información y recursos generales.' },
    ],
    note: { title: 'CIMA informa, no recomienda', text: 'La presencia de una referencia en CIMA no determina que sea adecuada para ti. Consulta las dudas de uso con un profesional sanitario.' },
  },
  {
    slug: 'farmacia-online-autorizada-espana',
    path: '/guias/farmacia-online-autorizada-espana',
    eyebrow: 'COMPRA SEGURA',
    title: 'Farmacia online autorizada España: información para verificar establecimientos',
    lead: 'Para comprobar una farmacia online autorizada en España hay que verificar el establecimiento en las fuentes oficiales. Una afirmación comercial no sustituye la identificación de la farmacia, el logotipo común europeo ni su coincidencia con el listado oficial.',
    image: '/images/banners/private-by-design.webp',
    imageAlt: 'Persona adulta verificando la identidad de un establecimiento en línea',
    sections: [
      { heading: 'Comprobar el logotipo común europeo', paragraphs: ['Las webs que venden legalmente medicamentos a distancia deben mostrar el logotipo común europeo. El logotipo debe poder pulsarse y dirigir al listado de la autoridad competente, donde se comprueba que el establecimiento figura con sus datos.', 'No basta con que una web muestre una imagen del logotipo. El enlace y la coincidencia con el listado oficial forman parte de la verificación.'] },
      { heading: 'Comprobar una farmacia española autorizada', paragraphs: ['DISTAFARMA reúne los listados públicos de oficinas de farmacia comunicadas para la venta a distancia de medicamentos de uso humano no sujetos a prescripción. Para verificar una farmacia española o una farmacia autorizada, compara el nombre, la dirección y el sitio web del establecimiento.', 'En España, los medicamentos sujetos a receta no pueden venderse por Internet. La oferta de este tipo de medicamentos o la ausencia de identificación clara son señales para detener la operación y comprobar la web.'] },
      { heading: 'Receta médica y receta electrónica', paragraphs: ['Una receta médica es el documento mediante el que un profesional legalmente facultado prescribe un medicamento para un paciente. La receta electrónica permite emitir y transmitir esa prescripción por medios digitales para su posterior dispensación, pero no convierte un medicamento sujeto a receta en un producto de venta online.', 'Tener una receta en papel o una receta electrónica no autoriza la compra telemática de medicamentos sujetos a prescripción en España. La dispensación debe realizarse por los canales legalmente establecidos.'] },
      { heading: 'Verificar también el medicamento', paragraphs: ['La autorización del establecimiento y la identidad del medicamento son comprobaciones diferentes. CIMA permite revisar si existe una coincidencia exacta del medicamento y consultar su información oficial.', 'Evita basarte únicamente en anuncios, precios, testimonios o similitud del envase. Ante dudas, consulta con una oficina de farmacia o con la autoridad sanitaria competente.'] },
    ],
    faqs: [
      { question: '¿Cómo se comprueba el logotipo europeo?', answer: 'Púlsalo y comprueba que dirige al listado de la autoridad competente y que los datos del establecimiento coinciden con la web visitada.' },
      { question: '¿Qué medicamentos pueden venderse legalmente por Internet en España?', answer: 'La venta a distancia se limita a medicamentos de uso humano no sujetos a prescripción, a través de oficinas de farmacia que cumplen los requisitos aplicables.' },
      { question: '¿Cómo se verifica la autorización de una farmacia online?', answer: 'Comprueba que el logotipo común europeo enlaza al listado de la autoridad competente y que el nombre, la dirección y el dominio coinciden exactamente con el establecimiento consultado.' },
      { question: '¿Una receta electrónica permite comprar por Internet cualquier medicamento?', answer: 'No. La receta electrónica transmite una prescripción para su dispensación, pero en España los medicamentos sujetos a receta no pueden venderse por Internet.' },
    ],
    sources: [
      { label: 'AEMPS: campaña contra la venta ilegal de medicamentos en Internet', href: 'https://www.aemps.gob.es/informa/campanas-institucionales/campana-contra-la-venta-ilegal-de-medicamentos-en-internet/' },
      { label: 'DISTAFARMA/AEMPS: listados de oficinas de farmacia', href: 'https://distafarma.aemps.es/' },
      { label: 'Ministerio de Sanidad: receta electrónica del SNS', href: 'https://www.sanidad.gob.es/areas/saludDigital/recetaElectronicaSNS/home.htm' },
    ],
    relatedLinks: [
      { label: 'Cómo verificar un medicamento en CIMA', href: '/guias/como-verificar-un-medicamento-en-cima', description: 'Comprueba la identidad y los documentos oficiales.' },
      { label: 'Efectos secundarios de medicamentos', href: '/guias/efectos-secundarios-de-medicamentos', description: 'Consulta información de seguridad oficial.' },
      { label: 'Salud sexual masculina', href: '/salud-sexual-masculina', description: 'Recursos educativos generales.' },
    ],
    note: { title: 'Verificación independiente', text: 'Comprueba siempre el establecimiento en los listados oficiales. Saludonnet no vende ni dispensa medicamentos.' },
  },
];

export function approvedGuideBySlug(slug: string) {
  return approvedGuides.find(guide => guide.slug === slug);
}
