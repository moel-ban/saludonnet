export type VerificationStatus = 'verificado' | 'declaracion_de_envase' | 'sin_verificar';

export type VerifiedField = {
  value: string;
  status: VerificationStatus;
  detail?: string;
};

export type MedicineFaq = {
  question: string;
  answer: string;
};

export type MedicineSource = {
  label: string;
  url: string;
  scope: string;
};

export type InformationalMedicine = {
  id: string;
  slug: string;
  name: string;
  h1: string;
  category: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  description: string[];
  activeIngredient: VerifiedField;
  concentration: VerifiedField;
  manufacturer: VerifiedField;
  pharmaceuticalForm: VerifiedField;
  presentation: VerifiedField;
  authorization: VerifiedField;
  prescription: VerifiedField;
  safety: string[];
  faqs: MedicineFaq[];
  sources: MedicineSource[];
  sections: { h2: string; h3: string[] }[];
  keywords: string[];
  seoTitle: string;
  seoDescription: string;
  availability: 'proximamente';
  published: false;
  purchasable: false;
  informationalPublished: boolean;
};

const cimaSource = (name: string): MedicineSource => ({
  label: `CIMA · consulta por nombre: ${name}`,
  url: `https://cima.aemps.es/cima/rest/medicamentos?nombre=${encodeURIComponent(name)}`,
  scope: 'Comprobación de existencia de ficha regulatoria en España.',
});

const aempsSource: MedicineSource = {
  label: 'AEMPS · Centro de Información Online de Medicamentos',
  url: 'https://www.aemps.gob.es/',
  scope: 'Criterios generales de autorización y seguridad de medicamentos en España.',
};

const israelSource: MedicineSource = {
  label: 'Ministerio de Salud de Israel · productos no autorizados de potenciación sexual',
  url: 'https://www.gov.il/en/pages/illegal-products-sold-enhance-male-potency',
  scope: 'Referencia de laboratorio sobre composición declarada o detectada en productos no autorizados.',
};

const mhraSource: MedicineSource = {
  label: 'MHRA · busca de productos no autorizados',
  url: 'https://products.mhra.gov.uk/',
  scope: 'Comprobación de licencia de comercialización en Reino Unido.',
};

const hkCustomsSource: MedicineSource = {
  label: 'Hong Kong Customs · avisos CTIB/PPM/0030/23 y CTIB/PPM/0046/23',
  url: 'https://www.customs.gov.hk/en/',
  scope: 'Referencia oficial sobre composición declarada en productos incautados.',
};

const tgaSource: MedicineSource = {
  label: 'TGA · Australian Register of Therapeutic Goods',
  url: 'https://www.tga.gov.au/resources/artg',
  scope: 'Comprobación de registro de terapéuticas en Australia.',
};

export const verificationLabel: Record<VerificationStatus, string> = {
  verificado: 'Verificado en fuente oficial',
  declaracion_de_envase: 'Declaración de envase o catálogo; sin verificación oficial',
  sin_verificar: 'Sin verificar',
};

export const informationalMedicines: InformationalMedicine[] = [
  {
    id: 'M1',
    slug: 'cenforce-100',
    name: 'Cenforce 100',
    h1: 'Cenforce 100: información sobre sildenafilo 100 mg',
    category: 'Información sobre sildenafilo',
    image: '/images/products/cenforce-100-mg.webp',
    imageAlt: 'Imagen local asignada a la ficha informativa de Cenforce 100.',
    shortDescription:
      'Ficha informativa no comercial sobre un producto con sildenafilo en España, con composición, presentación y límites de verificación claramente separados.',
    description: [
      'Cenforce 100 aparece en fuentes regulatorias no españolas como un producto con sildenafilo en dosis de 100 mg. Esa identidad se aplica al envase examinado por una autoridad ajena a la Unión Europea; no equivale a una autorización de comercialización en España.',
      'La consulta de la base de datos CIMA por la denominación «Cenforce» devuelve cero resultados. Por tanto, esta ficha no puede presentar el producto como medicamento autorizado ni atribuirle un prospecto español específico.',
      'Esta página existe solo para organizar información verificable y advertir de las incógnitas. No es una ficha de venta, no contiene precio, no oferta existencias y no sustituye la valoración de un profesional sanitario.',
    ],
    activeIngredient: {
      value: 'Sildenafilo',
      status: 'verificado',
      detail: 'Composición señalada en la referencia de laboratorio del Ministerio de Salud de Israel.',
    },
    concentration: {
      value: '100 mg por comprimido',
      status: 'verificado',
      detail: 'Dosis declarada en la referencia regulatoria no española revisada.',
    },
    manufacturer: {
      value: 'Centurion Laboratories',
      status: 'declaracion_de_envase',
      detail: 'Nombre declarado en el envase y en catálogos; sin ficha CIMA que lo confirme para España.',
    },
    pharmaceuticalForm: {
      value: 'Comprimido oral',
      status: 'verificado',
      detail: 'Forma farmacéutica indicada en la referencia regulatoria revisada.',
    },
    presentation: {
      value: '100 mg; número de comprimidos no verificado en fuente oficial española',
      status: 'sin_verificar',
      detail: 'No se muestra ninguna presentación autorizada en CIMA.',
    },
    authorization: {
      value: 'Sin autorización de comercialización verificable en España',
      status: 'sin_verificar',
      detail: 'La consulta CIMA por «Cenforce» devuelve 0 resultados.',
    },
    prescription: {
      value: 'Uso sujeto a valoración profesional; prescripción concreta no verificada para esta referencia',
      status: 'sin_verificar',
      detail: 'El sildenafilo requiere valoración clínica y no debe adquirirse sin control profesional.',
    },
    safety: [
      'No combinar con nitratos ni con otros tratamientos para la disfunción eréctil sin indicación médica.',
      'Consultar antes de usar si existen antecedentes cardiovasculares, hipotensión, retinopatía o pérdida auditiva súbita.',
      'Ante dolor torácico, mareo intenso o síncope tras la toma, buscar atención urgente.',
      'La ausencia de ficha CIMA impide confirmar excipientes, posología y advertencias específicas de este envase.',
    ],
    faqs: [
      {
        question: '¿Cenforce 100 está autorizado en España?',
        answer:
          'No hay ficha en CIMA con esa denominación. Sin una autorización verificable en España, la ficha no puede presentarse como medicamento autorizado.',
      },
      {
        question: '¿Qué principio activo se ha identificado?',
        answer:
          'Una referencia del Ministerio de Salud de Israel identifica sildenafilo en 100 mg. Esa referencia es externa a España y no sustituye una ficha AEMPS.',
      },
      {
        question: '¿Puede comprarse sin receta?',
        answer:
          'Esta ficha no verifica una vía de dispensación legal en España. El sildenafilo debe utilizarse solo tras valoración profesional.',
      },
      {
        question: '¿Por qué no aparece precio ni botón de compra?',
        answer:
          'Es una ficha informativa no comercial. No forma parte del catálogo comprable y no genera oferta comercial.',
      },
    ],
    sources: [cimaSource('Cenforce'), israelSource, aempsSource],
    sections: [
      { h2: 'Qué se sabe de Cenforce 100', h3: ['Identidad declarada', 'Límite de la verificación española'] },
      { h2: 'Composición y presentación de Cenforce 100', h3: ['Principio activo', 'Forma y dosis'] },
      { h2: 'Seguridad de Cenforce 100', h3: ['Interacciones relevantes', 'Señales de alerta'] },
      { h2: 'Preguntas sobre la ficha de Cenforce 100', h3: [] },
    ],
    keywords: ['Cenforce 100', 'sildenafilo 100 mg', 'CIMA Cenforce', 'sildenafilo sin autorización España', 'ficha informativa Cenforce'],
    seoTitle: 'Cenforce 100: sildenafilo y ficha informativa',
    seoDescription:
      'Información verificable sobre Cenforce 100: sildenafilo 100 mg, ausencia de ficha CIMA, composición declarada y advertencias de seguridad.',
    availability: 'proximamente',
    published: false,
    purchasable: false,
    informationalPublished: true,
  },
  {
    id: 'M2',
    slug: 'cenforce-150',
    name: 'Cenforce 150',
    h1: 'Cenforce 150: información sobre sildenafilo 150 mg',
    category: 'Información sobre sildenafilo',
    image: '/images/products/cenforce-150-mg.webp',
    imageAlt: 'Imagen local asignada a la ficha informativa de Cenforce 150.',
    shortDescription:
      'Ficha informativa no comercial sobre una dosis de sildenafilo superior a la habitual, con especial cautela por la falta de documentación regulatoria española.',
    description: [
      'Las referencias no españolas describen Cenforce 150 como un comprimido con 150 mg de sildenafilo. La dosis es superior a la de otras presentaciones de sildenafilo, por lo que cualquier uso debe ser valorado por un profesional.',
      'La búsqueda en CIMA por «Cenforce» no localiza fichas autorizadas. No existe, por tanto, prospecto español contrastado del que extraer posología, excipientes o contraindicaciones específicas.',
      'La ficha recoge únicamente datos con fuente y señala como no verificados el resto de atributos. No presenta el producto como alternativa terapéutica ni emite recomendaciones de uso.',
    ],
    activeIngredient: {
      value: 'Sildenafilo',
      status: 'verificado',
      detail: 'Dato señalado por una referencia de laboratorio no española revisada.',
    },
    concentration: {
      value: '150 mg por comprimido',
      status: 'verificado',
      detail: 'Dosis declarada en la referencia externa; no ratificada por CIMA.',
    },
    manufacturer: {
      value: 'Centurion Laboratories',
      status: 'declaracion_de_envase',
      detail: 'Fabricante declarado en envase y catálogos, sin confirmación regulatoria española.',
    },
    pharmaceuticalForm: {
      value: 'Comprimido oral',
      status: 'verificado',
      detail: 'Forma indicada en la referencia regulatoria no española.',
    },
    presentation: {
      value: '150 mg; envase comercial no verificado en España',
      status: 'sin_verificar',
      detail: 'No hay presentación autorizada consultable en CIMA.',
    },
    authorization: {
      value: 'Sin autorización de comercialización verificable en España',
      status: 'sin_verificar',
      detail: 'CIMA devuelve 0 resultados para la denominación «Cenforce».',
    },
    prescription: {
      value: 'Valoración profesional imprescindible; prescripción específica no verificada',
      status: 'sin_verificar',
      detail: 'Una dosis alta de sildenafilo no debe seleccionarse sin criterio médico.',
    },
    safety: [
      'La dosis de 150 mg no puede considerarse equivalente a la de presentaciones autorizadas de sildenafilo.',
      'Está contraindicada la combinación con nitratos; también requiere cautela con bloqueadores alfa y antiarrítmicos.',
      'Consultar si hay enfermedad cardiovascular, hipertensión no controlada, ulceración peptídica o trastorno retiniano.',
      'Dolor torácico, disnea, síncope o pérdida visual súbita requieren atención urgente.',
    ],
    faqs: [
      {
        question: '¿Es una dosis habitual de sildenafilo?',
        answer:
          'La referencia declara 150 mg. Al no existir ficha CIMA, esta ficha no puede compararla con una posología autorizada en España ni recomendarla.',
      },
      {
        question: '¿Qué fuente identifica el principio activo?',
        answer:
          'Una referencia del Ministerio de Salud de Israel. Es una fuente oficial, pero no acredita autorización ni seguridad de uso en España.',
      },
      {
        question: '¿Se puede sustituir por otra presentación?',
        answer:
          'No desde esta ficha. La sustitución entre dosis requiere prescripción y seguimiento profesional.',
      },
      {
        question: '¿Hay datos de excipientes?',
        answer:
          'No hay un prospecto español verificable. Los excipientes permanecen marcados como sin verificar.',
      },
    ],
    sources: [cimaSource('Cenforce'), israelSource, aempsSource],
    sections: [
      { h2: 'Qué se sabe de Cenforce 150', h3: ['Dosis declarada', 'Ausencia de prospecto español'] },
      { h2: 'Composición y dosis de Cenforce 150', h3: ['Sildenafilo declarado', 'Excipientes sin verificar'] },
      { h2: 'Riesgos de una dosis alta de sildenafilo', h3: ['Interacciones', 'Cuándo acudir a urgencias'] },
      { h2: 'Preguntas sobre Cenforce 150', h3: [] },
    ],
    keywords: ['Cenforce 150', 'sildenafilo 150 mg', 'dosis alta sildenafilo', 'Cenforce sin CIMA', 'seguridad sildenafilo'],
    seoTitle: 'Cenforce 150: sildenafilo 150 mg sin CIMA',
    seoDescription:
      'Ficha informativa de Cenforce 150: sildenafilo 150 mg declarado, sin ficha CIMA, riesgos de dosis alta y límites de verificación.',
    availability: 'proximamente',
    published: false,
    purchasable: false,
    informationalPublished: true,
  },
  {
    id: 'M3',
    slug: 'cenforce-200',
    name: 'Cenforce 200',
    h1: 'Cenforce 200: sildenafilo declarado y límites de prueba',
    category: 'Información sobre sildenafilo',
    image: '/images/products/cenforce-200-mg.webp',
    imageAlt: 'Imagen local asignada a la ficha informativa de Cenforce 200.',
    shortDescription:
      'Ficha informativa no comercial sobre una presentación de sildenafilo 200 mg cuya composición solo consta por declaración de envase o catálogo.',
    description: [
      'Cenforce 200 se presenta en catálogos no autorizados como un comprimido con 200 mg de sildenafilo. A diferencia de otras referencias de la serie, no se ha localizado una confirmación de laboratorio oficial comparable para esta dosis concreta.',
      'La consulta CIMA por «Cenforce» no encuentra fichas en España. En consecuencia, la dosis, el fabricante y los excipientes deben considerarse datos declarados, no datos regulatorios verificados.',
      'La ficha mantiene una separación estricta entre lo declarado y lo verificado. Sirve para documentar incógnitas y evitar que la presentación se interprete como una opción terapéutica segura.',
    ],
    activeIngredient: {
      value: 'Sildenafilo, según declaración de envase y catálogos',
      status: 'declaracion_de_envase',
      detail: 'No se ha localizado confirmación oficial equivalente a la de otras dosis de la serie.',
    },
    concentration: {
      value: '200 mg por comprimido, declarado',
      status: 'declaracion_de_envase',
      detail: 'Dosis duplicada respecto a referencias de 100 mg; sin validación CIMA.',
    },
    manufacturer: {
      value: 'Centurion Laboratories, declarado',
      status: 'declaracion_de_envase',
      detail: 'Dato de envase/catálogo sin ficha regulatoria española.',
    },
    pharmaceuticalForm: {
      value: 'Comprimido oral, declarado',
      status: 'declaracion_de_envase',
      detail: 'Forma descrita en catálogos; sin prospecto español contrastado.',
    },
    presentation: {
      value: '200 mg, declarado; formato de envase sin verificar',
      status: 'sin_verificar',
      detail: 'No consta presentación autorizada en CIMA.',
    },
    authorization: {
      value: 'Sin ficha CIMA; autorización no verificable',
      status: 'sin_verificar',
      detail: '0 resultados en la consulta regulatoria por denominación.',
    },
    prescription: {
      value: 'No verificada; uso desaconsejado sin valoración médica',
      status: 'sin_verificar',
      detail: 'Una dosis declarada de 200 mg eleva la cautela clínica.',
    },
    safety: [
      'La concentración declarada no puede compararse con una dosis autorizada porque no hay ficha CIMA.',
      'No combinar con nitratos; evitar la combinación con otros inhibidores de PDE5 sin indicación profesional.',
      'La falta de confirmación oficial impide descartar diferencias reales de contenido respecto al envase.',
      'Mareo, visión alterada, dolor torácico o síncope requieren interrupción y valoración urgente.',
    ],
    faqs: [
      {
        question: '¿El sildenafilo de 200 mg está verificado?',
        answer:
          'Solo consta por declaración de envase o catálogo. No se ha localizado una confirmación de laboratorio oficial para esta dosis.',
      },
      {
        question: '¿Cenforce 200 figura en CIMA?',
        answer: 'No. La consulta por la denominación «Cenforce» devuelve cero fichas.',
      },
      {
        question: '¿Por qué la ficha evita recomendaciones de uso?',
        answer:
          'Porque no hay prospecto español ni datos suficientes para establecer posología, contraindicaciones o equivalencias.',
      },
      {
        question: '¿Es un producto publicado en la tienda?',
        answer: 'No. Es una ficha informativa no comercial, no comprable y no indexable.',
      },
    ],
    sources: [cimaSource('Cenforce'), aempsSource, hkCustomsSource],
    sections: [
      { h2: 'Declaración de Cenforce 200', h3: ['Concentración declarada', 'Fuente de la declaración'] },
      { h2: 'Diferencias de prueba frente a otras dosis', h3: ['Lo que sí se ha verificado', 'Lo que continúa sin verificar'] },
      { h2: 'Precauciones con Cenforce 200', h3: ['Dosis y combinaciones', 'Síntomas de alerta'] },
      { h2: 'Preguntas sobre Cenforce 200', h3: [] },
    ],
    keywords: ['Cenforce 200', 'sildenafilo 200 mg declarado', 'Cenforce CIMA 0 resultados', 'sildenafilo no autorizado', 'ficha Cenforce 200'],
    seoTitle: 'Cenforce 200: declaración y límites de prueba',
    seoDescription:
      'Cenforce 200: sildenafilo 200 mg declarado sin ficha CIMA. Revisa qué datos están verificados y cuáles siguen sin confirmación.',
    availability: 'proximamente',
    published: false,
    purchasable: false,
    informationalPublished: true,
  },
  {
    id: 'M4',
    slug: 'cenforce-d',
    name: 'Cenforce-D',
    h1: 'Cenforce-D: sildenafilo y dapoxetina declarados',
    category: 'Información sobre combinaciones',
    image: '/images/products/cenforce-d.webp',
    imageAlt: 'Imagen local asignada a la ficha informativa de Cenforce-D.',
    shortDescription:
      'Ficha informativa no comercial sobre una combinación declarada de sildenafilo y dapoxetina, sin registro sanitario verificable en España.',
    description: [
      'El envase de Cenforce-D declara 100 mg de sildenafilo y 60 mg de dapoxetina. La combinación de un inhibidor de PDE5 con un inhibidor selectivo de recaptación de serotonina exige una valoración clínica más cuidadosa que un producto de un solo principio activo.',
      'La referencia australiana TGA consultada no registra este producto en el ARTG, y CIMA tampoco devuelve resultados para la denominación. Por tanto, no hay ficha española que confirme dosis, excipientes ni condiciones de dispensación.',
      'Esta ficha recoge la declaración y advierte de la ausencia de verificación. No sugiere sustituir tratamientos ni evalúa la conveniencia de la combinación.',
    ],
    activeIngredient: {
      value: 'Sildenafilo y dapoxetina, según declaración de envase',
      status: 'declaracion_de_envase',
      detail: 'Combinación declarada en envase y catálogos; sin ficha CIMA que la confirme.',
    },
    concentration: {
      value: '100 mg de sildenafilo + 60 mg de dapoxetina, declarado',
      status: 'declaracion_de_envase',
      detail: 'No verificada por una autoridad española.',
    },
    manufacturer: {
      value: 'Centurion Laboratories, declarado',
      status: 'declaracion_de_envase',
      detail: 'Fabricante declarado en el envase.',
    },
    pharmaceuticalForm: {
      value: 'Comprimido oral combinado, declarado',
      status: 'declaracion_de_envase',
      detail: 'Forma descrita en catálogos; sin prospecto autorizado en España.',
    },
    presentation: {
      value: '100 mg/60 mg, declarado; envase sin verificar',
      status: 'sin_verificar',
      detail: 'No hay presentación autorizada consultable en CIMA.',
    },
    authorization: {
      value: 'No registrado en ARTG según TGA; sin ficha CIMA',
      status: 'sin_verificar',
      detail: 'La ausencia de registro externo no acredita ni desacredita por sí sola un uso clínico en España.',
    },
    prescription: {
      value: 'La dapoxetina requiere valoración profesional; vía concreta no verificada',
      status: 'sin_verificar',
      detail: 'La combinación no debe iniciarse sin revisión de antecedentes y medicación concomitante.',
    },
    safety: [
      'La dapoxetina puede producir mareo, somnolencia o síncope; evitar alcohol y tareas que requieran atención sostenida.',
      'Revisar el uso de antidepresivos, inhibidores de MAO y otros fármacos serotoninérgicos antes de cualquier combinación.',
      'No combinar el componente de sildenafilo con nitratos ni con otros tratamientos para disfunción eréctil sin indicación médica.',
      'La ausencia de ficha CIMA impide confirmar la seguridad de esta combinación específica en España.',
    ],
    faqs: [
      {
        question: '¿Qué principios activos declara Cenforce-D?',
        answer: 'Declara sildenafilo 100 mg y dapoxetina 60 mg. Ambos datos permanecen como declaración de envase.',
      },
      {
        question: '¿Está registrado en Australia?',
        answer: 'La búsqueda en el ARTG de TGA no localiza este producto. Tampoco aparece en CIMA.',
      },
      {
        question: '¿Por qué requiere más cautela que un producto de un solo principio activo?',
        answer: 'Porque añade dapoxetina, con efectos propios sobre el sistema nervioso y posibles interacciones con antidepresivos.',
      },
      {
        question: '¿Esta ficha permite comprarlo?',
        answer: 'No. Es una ficha informativa no comercial y sin acción comercial.',
      },
    ],
    sources: [cimaSource('Cenforce-D'), tgaSource, aempsSource],
    sections: [
      { h2: 'Combinación declarada de Cenforce-D', h3: ['Sildenafilo declarado', 'Dapoxetina declarada'] },
      { h2: 'Registro y documentación de Cenforce-D', h3: ['Situación en CIMA', 'Situación en TGA'] },
      { h2: 'Seguridad de la combinación', h3: ['Efectos de la dapoxetina', 'Interacciones relevantes'] },
      { h2: 'Preguntas sobre Cenforce-D', h3: [] },
    ],
    keywords: ['Cenforce-D', 'sildenafilo dapoxetina', 'dapoxetina 60 mg', 'Cenforce D sin registro', 'combinación no autorizada'],
    seoTitle: 'Cenforce-D: sildenafilo y dapoxetina declarados',
    seoDescription:
      'Información sobre Cenforce-D: combinación declarada de sildenafilo 100 mg y dapoxetina 60 mg, sin registro CIMA ni ARTG verificado.',
    availability: 'proximamente',
    published: false,
    purchasable: false,
    informationalPublished: true,
  },
  {
    id: 'M5',
    slug: 'super-kamagra',
    name: 'Super Kamagra',
    h1: 'Super Kamagra: composición declarada en fuentes oficiales',
    category: 'Información sobre combinaciones',
    image: '/images/products/super-kamagra.webp',
    imageAlt: 'Imagen local asignada a la ficha informativa de Super Kamagra.',
    shortDescription:
      'Ficha informativa no comercial sobre una combinación de sildenafilo y dapoxetina identificada por autoridades no españolas, sin licencia verificable en España o Reino Unido.',
    description: [
      'Los avisos de aduanas de Hong Kong y la base de productos no autorizados de MHRA identifican Super Kamagra como un producto fuera de los canales regulatorios habituales. La composición declarada en esos avisos es sildenafilo 100 mg y dapoxetina 60 mg.',
      'La consulta CIMA por «Kamagra» devuelve cero resultados en España, y la referencia MHRA lo clasifica como no autorizado en Reino Unido. Estos datos no permiten presentar el producto como medicamento autorizado.',
      'La ficha conserva la distinción entre composición señalada por fuentes oficiales extranjeras y autorización de comercialización. No incluye consejos de dosificación ni lenguaje promocional.',
    ],
    activeIngredient: {
      value: 'Sildenafilo y dapoxetina',
      status: 'verificado',
      detail: 'Composición declarada en avisos oficiales de aduanas y referencia MHRA.',
    },
    concentration: {
      value: '100 mg de sildenafilo + 60 mg de dapoxetina',
      status: 'verificado',
      detail: 'Dosis declarada en los avisos CTIB/PPM/0030/23 y CTIB/PPM/0046/23.',
    },
    manufacturer: {
      value: 'No confirmado en fuente regulatoria española',
      status: 'sin_verificar',
      detail: 'La atribución a Ajanta Pharma procede de catálogos no regulatorios.',
    },
    pharmaceuticalForm: {
      value: 'Comprimido oral combinado',
      status: 'declaracion_de_envase',
      detail: 'Forma declarada en avisos y catálogos; sin prospecto español.',
    },
    presentation: {
      value: '100 mg/60 mg; presentación no autorizada en España',
      status: 'sin_verificar',
      detail: 'Sin ficha CIMA que defina un formato autorizado.',
    },
    authorization: {
      value: 'No autorizado según MHRA; sin ficha CIMA',
      status: 'sin_verificar',
      detail: 'La consulta CIMA por «Kamagra» devuelve 0 resultados.',
    },
    prescription: {
      value: 'Combinación que requiere valoración profesional; dispensación no verificada',
      status: 'sin_verificar',
      detail: 'No se puede acreditar una vía legal de dispensación en España a partir de estas fuentes.',
    },
    safety: [
      'El componente de sildenafilo no debe combinarse con nitratos ni con otros inhibidores de PDE5 sin indicación médica.',
      'La dapoxetina puede causar mareo o síncope; se recomienda evitar alcohol y conducción si aparecen estos efectos.',
      'Revisar antidepresivos y otros fármacos serotoninérgicos antes de cualquier uso de dapoxetina.',
      'La condición de producto no autorizado impide verificar calidad farmacéutica, excipientes y trazabilidad en España.',
    ],
    faqs: [
      {
        question: '¿Qué fuentes identifican su composición?',
        answer:
          'Los avisos de aduanas de Hong Kong CTIB/PPM/0030/23 y CTIB/PPM/0046/23, además de la base de productos no autorizados de MHRA.',
      },
      {
        question: '¿Está autorizado en el Reino Unido?',
        answer: 'No. MHRA lo recoge como producto no autorizado.',
      },
      {
        question: '¿Y en España?',
        answer: 'CIMA no devuelve fichas para «Kamagra», por lo que no hay autorización verificable.',
      },
      {
        question: '¿Se puede comprar en esta tienda?',
        answer: 'No. Es una ficha informativa no comercial, sin precio y sin carrito.',
      },
    ],
    sources: [cimaSource('Kamagra'), mhraSource, hkCustomsSource, aempsSource],
    sections: [
      { h2: 'Qué identifica Super Kamagra', h3: ['Avisos de aduanas', 'Referencia MHRA'] },
      { h2: 'Composición de Super Kamagra', h3: ['Sildenafilo declarado', 'Dapoxetina declarada'] },
      { h2: 'Situación regulatoria de Super Kamagra', h3: ['España', 'Reino Unido'] },
      { h2: 'Preguntas sobre Super Kamagra', h3: [] },
    ],
    keywords: ['Super Kamagra', 'sildenafilo dapoxetina 100 60', 'Kamagra MHRA no autorizado', 'CIMA Kamagra 0', 'super kamagra composición'],
    seoTitle: 'Super Kamagra: composición y no autorización',
    seoDescription:
      'Super Kamagra: sildenafilo 100 mg y dapoxetina 60 mg declarados por fuentes oficiales, sin autorización MHRA ni ficha CIMA.',
    availability: 'proximamente',
    published: false,
    purchasable: false,
    informationalPublished: true,
  },
  {
    id: 'M6',
    slug: 'vidalista-black-80',
    name: 'Vidalista Black 80',
    h1: 'Vidalista Black 80: tadalafilo declarado sin confirmación oficial',
    category: 'Información sobre tadalafilo',
    image: '/images/products/vidalista-80-mg.webp',
    imageAlt: 'Imagen local asignada a la ficha informativa de Vidalista Black 80.',
    shortDescription:
      'Ficha informativa no comercial sobre una presentación de tadalafilo 80 mg cuyos datos proceden de material comercial y no de fuentes regulatorias.',
    description: [
      'Vidalista Black 80 se describe en material comercial como un comprimido con 80 mg de tadalafilo fabricado por Centurion Laboratories. No se ha localizado una ficha regulatoria oficial que confirme esa composición ni una entrada en el catálogo del fabricante.',
      'CIMA no devuelve resultados para «Vidalista». A diferencia de otras referencias de la serie, tampoco se ha encontrado una confirmación de laboratorio equivalente en fuentes gubernamentales consultadas.',
      'La ficha presenta todos los datos como declarados o no verificados. No atribuye eficacia, seguridad ni equivalencia con tratamientos autorizados.',
    ],
    activeIngredient: {
      value: 'Tadalafilo, según material comercial',
      status: 'declaracion_de_envase',
      detail: 'Sin confirmación regulatoria oficial localizada para esta referencia concreta.',
    },
    concentration: {
      value: '80 mg por comprimido, declarado',
      status: 'declaracion_de_envase',
      detail: 'Dosis superior a las presentaciones habituales; sin validación CIMA.',
    },
    manufacturer: {
      value: 'Centurion Laboratories, declarado',
      status: 'declaracion_de_envase',
      detail: 'No confirmado en un catálogo oficial del fabricante accesible durante la verificación.',
    },
    pharmaceuticalForm: {
      value: 'Comprimido oral, declarado',
      status: 'declaracion_de_envase',
      detail: 'Descripción comercial, sin prospecto autorizado en España.',
    },
    presentation: {
      value: '80 mg declarado; formato de envase sin verificar',
      status: 'sin_verificar',
      detail: 'No hay presentación autorizada consultable en CIMA.',
    },
    authorization: {
      value: 'Sin ficha CIMA ni registro oficial verificado',
      status: 'sin_verificar',
      detail: 'La búsqueda por denominación devuelve 0 resultados.',
    },
    prescription: {
      value: 'Uso no verificable; requiere valoración profesional',
      status: 'sin_verificar',
      detail: 'No hay base regulatoria para establecer condiciones de dispensación.',
    },
    safety: [
      'La concentración declarada de 80 mg no puede considerarse equivalente a una dosis autorizada de tadalafilo.',
      'El tadalafilo no debe combinarse con nitratos; requiere cautela con bloqueadores alfa y fármacos que prolongan el intervalo QT.',
      'Consultar si existen antecedentes cardiovasculares, insuficiencia renal o hepática, o pérdida auditiva súbita.',
      'La falta de verificación oficial impide confirmar excipientes, contenido real y trazabilidad del envase.',
    ],
    faqs: [
      {
        question: '¿Vidalista Black 80 aparece en CIMA?',
        answer: 'No. La consulta por «Vidalista» devuelve cero fichas.',
      },
      {
        question: '¿El tadalafilo 80 mg está confirmado por una autoridad?',
        answer:
          'No se ha localizado esa confirmación. El dato procede de material comercial y se muestra como declaración.',
      },
      {
        question: '¿Se conoce el fabricante de forma oficial?',
        answer: 'Solo por declaración comercial; no por un catálogo regulatorio verificado.',
      },
      {
        question: '¿Por qué no hay precio?',
        answer: 'Porque es una ficha informativa no comercial y no se quiere generar una oferta comercial.',
      },
    ],
    sources: [cimaSource('Vidalista'), aempsSource, tgaSource],
    sections: [
      { h2: 'Declaración de Vidalista Black 80', h3: ['Principio activo declarado', 'Fabricante declarado'] },
      { h2: 'Verificación de Vidalista Black 80', h3: ['CIMA', 'Fuentes no regulatorias'] },
      { h2: 'Precauciones con tadalafilo declarado', h3: ['Dosis y combinaciones', 'Antecedentes relevantes'] },
      { h2: 'Preguntas sobre Vidalista Black 80', h3: [] },
    ],
    keywords: ['Vidalista Black 80', 'tadalafilo 80 mg', 'Vidalista sin CIMA', 'tadalafilo declarado', 'Vidalista Black declaración'],
    seoTitle: 'Vidalista Black 80: tadalafilo declarado',
    seoDescription:
      'Ficha de Vidalista Black 80: tadalafilo 80 mg declarado sin ficha CIMA, con fabricante y composición marcados como no verificados.',
    availability: 'proximamente',
    published: false,
    purchasable: false,
    informationalPublished: true,
  },
  {
    id: 'M7',
    slug: 'vidalista-60',
    name: 'Vidalista 60',
    h1: 'Vidalista 60: tadalafilo declarado y sin ficha CIMA',
    category: 'Información sobre tadalafilo',
    image: '/images/products/vidalista-60-mg.webp',
    imageAlt: 'Imagen local asignada a la ficha informativa de Vidalista 60.',
    shortDescription:
      'Ficha informativa no comercial sobre una referencia de tadalafilo 60 mg sin documentación regulatoria española y con identidad declarada en catálogos.',
    description: [
      'Vidalista 60 se describe en catálogos no regulatorios como un comprimido con 60 mg de tadalafilo, atribuido a Centurion Laboratories. La referencia no aparece en CIMA.',
      'La ausencia de ficha AEMPS impide verificar dosis, excipientes, prospecto, presentación autorizada y vía de dispensación. Los datos disponibles se clasifican como declaración de envase o catálogo.',
      'La ficha agrupa la información conocida y deja constancia explícita de lo que no puede confirmarse. No presenta el producto como alternativa a tratamientos autorizados.',
    ],
    activeIngredient: {
      value: 'Tadalafilo, según declaración de envase y catálogos',
      status: 'declaracion_de_envase',
      detail: 'Sin confirmación en ficha regulatoria española.',
    },
    concentration: {
      value: '60 mg por comprimido, declarado',
      status: 'declaracion_de_envase',
      detail: 'Dosis declarada; sin validación CIMA.',
    },
    manufacturer: {
      value: 'Centurion Laboratories, declarado',
      status: 'declaracion_de_envase',
      detail: 'Atribución comercial no confirmada por una fuente regulatoria.',
    },
    pharmaceuticalForm: {
      value: 'Comprimido oral, declarado',
      status: 'declaracion_de_envase',
      detail: 'Forma descrita en catálogos; sin prospecto español.',
    },
    presentation: {
      value: '60 mg declarado; envase sin verificar',
      status: 'sin_verificar',
      detail: 'No consta presentación autorizada en CIMA.',
    },
    authorization: {
      value: 'Sin autorización verificable en España',
      status: 'sin_verificar',
      detail: 'CIMA devuelve 0 resultados para «Vidalista».',
    },
    prescription: {
      value: 'No verificada; valoración profesional necesaria',
      status: 'sin_verificar',
      detail: 'El tadalafilo requiere valoración clínica antes de su uso.',
    },
    safety: [
      'No combinar con nitratos bajo ninguna circunstancia sin indicación médica.',
      'Precaución con bloqueadores alfa, antihipertensivos y tratamientos que afecten al ritmo cardíaco.',
      'Consultar en caso de cardiopatía, insuficiencia renal o hepática, o pérdida visual o auditiva súbita.',
      'La falta de prospecto verificable impide conocer excipientes y advertencias específicas del envase.',
    ],
    faqs: [
      {
        question: '¿Vidalista 60 está en CIMA?',
        answer: 'No. La búsqueda por la denominación «Vidalista» no devuelve resultados.',
      },
      {
        question: '¿Qué principio activo se declara?',
        answer: 'Se declara tadalafilo 60 mg, pero el dato procede de envase o catálogos, no de una ficha oficial española.',
      },
      {
        question: '¿Puede compararse con un tratamiento autorizado?',
        answer: 'No desde esta ficha. No hay datos suficientes para establecer equivalencia.',
      },
      {
        question: '¿Es comprable?',
        answer: 'No. Es una ficha informativa no comercial, sin precio.',
      },
    ],
    sources: [cimaSource('Vidalista'), aempsSource],
    sections: [
      { h2: 'Identidad declarada de Vidalista 60', h3: ['Tadalafilo declarado', 'Fabricante atribuido'] },
      { h2: 'Documentación de Vidalista 60', h3: ['CIMA', 'Prospecto no disponible'] },
      { h2: 'Seguridad del tadalafilo declarado', h3: ['Interacciones', 'Antecedentes a revisar'] },
      { h2: 'Preguntas sobre Vidalista 60', h3: [] },
    ],
    keywords: ['Vidalista 60', 'tadalafilo 60 mg', 'Vidalista CIMA', 'tadalafilo no autorizado', 'Vidalista declaración'],
    seoTitle: 'Vidalista 60: tadalafilo declarado sin CIMA',
    seoDescription:
      'Vidalista 60: tadalafilo 60 mg declarado, sin ficha CIMA. Revisa composición, fabricante atribuido y advertencias de seguridad.',
    availability: 'proximamente',
    published: false,
    purchasable: false,
    informationalPublished: true,
  },
  {
    id: 'M8',
    slug: 'vidalista-20',
    name: 'Vidalista 20',
    h1: 'Vidalista 20: información sobre tadalafilo 20 mg declarado',
    category: 'Información sobre tadalafilo',
    image: '/images/products/vidalista-20-mg.webp',
    imageAlt: 'Imagen local asignada a la ficha informativa de Vidalista 20.',
    shortDescription:
      'Ficha informativa no comercial sobre una dosis declarada de tadalafilo 20 mg sin registro español consultable ni prospecto verificado.',
    description: [
      'Vidalista 20 aparece en catálogos no regulatorios como un comprimido de 20 mg de tadalafilo. Esa dosis coincide con la de algunas presentaciones autorizadas de tadalafilo, pero la identidad del producto aquí descrito no puede equipararse a ellas.',
      'La consulta CIMA por «Vidalista» no encuentra fichas. No hay, por tanto, documentación española que confirme el laboratorio, los excipientes o las condiciones de uso de este envase concreto.',
      'La ficha mantiene el contraste entre la cifra declarada y la falta de verificación regulatoria. No emite juicios de eficacia ni instrucciones de tratamiento.',
    ],
    activeIngredient: {
      value: 'Tadalafilo, según declaración de envase y catálogos',
      status: 'declaracion_de_envase',
      detail: 'No verificado por CIMA para esta denominación.',
    },
    concentration: {
      value: '20 mg por comprimido, declarado',
      status: 'declaracion_de_envase',
      detail: 'La cifra coincide con dosis de productos autorizados, pero no acredita este envase.',
    },
    manufacturer: {
      value: 'Centurion Laboratories, declarado',
      status: 'declaracion_de_envase',
      detail: 'Atribución comercial sin confirmación regulatoria.',
    },
    pharmaceuticalForm: {
      value: 'Comprimido oral, declarado',
      status: 'declaracion_de_envase',
      detail: 'Forma declarada; sin prospecto español contrastado.',
    },
    presentation: {
      value: '20 mg declarado; presentación no autorizada verificable',
      status: 'sin_verificar',
      detail: 'CIMA no muestra una presentación para «Vidalista».',
    },
    authorization: {
      value: 'Sin ficha CIMA verificable',
      status: 'sin_verificar',
      detail: '0 resultados en la consulta por denominación.',
    },
    prescription: {
      value: 'Valoración profesional necesaria; vía concreta no verificada',
      status: 'sin_verificar',
      detail: 'La dosis no elimina la necesidad de control médico previo.',
    },
    safety: [
      'La coincidencia de dosis con productos autorizados no garantiza composición ni calidad equivalente.',
      'No usar con nitratos; consultar si se toman bloqueadores alfa o antiarrítmicos.',
      'Valorar antecedentes cardiovasculares, renales y hepáticos antes de cualquier uso de tadalafilo.',
      'Ante pérdida visual o auditiva súbita, dolor torácico o síncope, acudir a urgencias.',
    ],
    faqs: [
      {
        question: '¿20 mg es una dosis autorizada de tadalafilo?',
        answer:
          'Existen productos autorizados con 20 mg, pero Vidalista 20 no tiene ficha CIMA. La cifra por sí sola no acredita este producto.',
      },
      {
        question: '¿Quién fabrica Vidalista 20?',
        answer: 'Se atribuye a Centurion Laboratories en catálogos; no hay confirmación regulatoria española.',
      },
      {
        question: '¿Hay prospecto disponible?',
        answer: 'No hay un prospecto español verificable para esta denominación.',
      },
      {
        question: '¿Aparece en el catálogo de compra?',
        answer: 'No. Es una ficha informativa no comercial.',
      },
    ],
    sources: [cimaSource('Vidalista'), aempsSource],
    sections: [
      { h2: 'Dosis declarada de Vidalista 20', h3: ['20 mg de tadalafilo', 'Equivalencias no asumidas'] },
      { h2: 'Falta de ficha de Vidalista 20', h3: ['CIMA', 'Prospecto y excipientes'] },
      { h2: 'Precauciones con Vidalista 20', h3: ['Combinaciones', 'Antecedentes clínicos'] },
      { h2: 'Preguntas sobre Vidalista 20', h3: [] },
    ],
    keywords: ['Vidalista 20', 'tadalafilo 20 mg declarado', 'Vidalista sin ficha', 'tadalafilo CIMA', 'Vidalista 20 seguridad'],
    seoTitle: 'Vidalista 20: tadalafilo 20 mg sin ficha',
    seoDescription:
      'Vidalista 20: tadalafilo 20 mg declarado sin ficha CIMA. La dosis no garantiza equivalencia con productos autorizados.',
    availability: 'proximamente',
    published: false,
    purchasable: false,
    informationalPublished: true,
  },
  {
    id: 'M9',
    slug: 'vidalista-40',
    name: 'Vidalista 40',
    h1: 'Vidalista 40: tadalafilo 40 mg declarado sin verificación',
    category: 'Información sobre tadalafilo',
    image: '/images/products/vidalista-40-mg.webp',
    imageAlt: 'Imagen local asignada a la ficha informativa de Vidalista 40.',
    shortDescription:
      'Ficha informativa no comercial sobre una dosis declarada de tadalafilo 40 mg sin documentación regulatoria española ni fuente oficial de composición.',
    description: [
      'Vidalista 40 se describe en catálogos no autorizados como un comprimido con 40 mg de tadalafilo, atribuido a Centurion Laboratories. No se ha localizado una confirmación oficial de esa composición.',
      'El nombre «Vidalista» no genera fichas en CIMA. En consecuencia, tampoco hay prospecto, presentación autorizada ni vía de dispensación verificable para España.',
      'La ficha documenta la declaración y marca como no verificados todos los extremos que requerirían una fuente regulatoria. No recomienda su uso ni describe beneficios.',
    ],
    activeIngredient: {
      value: 'Tadalafilo, según declaración de catálogo',
      status: 'declaracion_de_envase',
      detail: 'Sin confirmación regulatoria localizada.',
    },
    concentration: {
      value: '40 mg por comprimido, declarado',
      status: 'declaracion_de_envase',
      detail: 'Dosis declarada; sin validación CIMA.',
    },
    manufacturer: {
      value: 'Centurion Laboratories, declarado',
      status: 'declaracion_de_envase',
      detail: 'Atribución comercial, no confirmada por autoridad sanitaria.',
    },
    pharmaceuticalForm: {
      value: 'Comprimido oral, declarado',
      status: 'declaracion_de_envase',
      detail: 'Forma indicada en catálogos; sin prospecto verificado.',
    },
    presentation: {
      value: '40 mg declarado; envase sin verificar',
      status: 'sin_verificar',
      detail: 'No hay presentación autorizada en CIMA.',
    },
    authorization: {
      value: 'Sin autorización verificable en España',
      status: 'sin_verificar',
      detail: 'CIMA devuelve 0 resultados para «Vidalista».',
    },
    prescription: {
      value: 'No verificada; valoración profesional imprescindible',
      status: 'sin_verificar',
      detail: 'No hay base para establecer una condición de dispensación concreta.',
    },
    safety: [
      'La dosis declarada no puede contrastarse con una posología autorizada para esta denominación.',
      'No combinar con nitratos; extremar la cautela con antihipertensivos y bloqueadores alfa.',
      'Consultar si hay antecedentes de enfermedad cardiovascular, insuficiencia renal o hepática.',
      'La trazabilidad y los excipientes permanecen sin verificar al no existir ficha regulatoria.',
    ],
    faqs: [
      {
        question: '¿Vidalista 40 figura en CIMA?',
        answer: 'No. La consulta por «Vidalista» devuelve cero resultados.',
      },
      {
        question: '¿Qué se sabe del principio activo?',
        answer: 'Solo que los catálogos declaran tadalafilo 40 mg. No hay confirmación oficial verificada.',
      },
      {
        question: '¿Puede adquirirse legalmente en España según esta ficha?',
        answer: 'Esta ficha no puede acreditar ninguna vía legal de adquisición.',
      },
      {
        question: '¿Hay enlace de compra?',
        answer: 'No. La ficha no contiene precio, oferta ni botón de compra.',
      },
    ],
    sources: [cimaSource('Vidalista'), aempsSource],
    sections: [
      { h2: 'Declaración de Vidalista 40', h3: ['Tadalafilo declarado', 'Fabricante atribuido'] },
      { h2: 'Verificación de Vidalista 40', h3: ['CIMA', 'Ausencia de prospecto'] },
      { h2: 'Precauciones con Vidalista 40', h3: ['Dosis declarada', 'Síntomas de alerta'] },
      { h2: 'Preguntas sobre Vidalista 40', h3: [] },
    ],
    keywords: ['Vidalista 40', 'tadalafilo 40 mg', 'Vidalista sin autorización', 'CIMA Vidalista 0', 'Vidalista 40 declarado'],
    seoTitle: 'Vidalista 40: tadalafilo 40 mg sin verificar',
    seoDescription:
      'Vidalista 40: tadalafilo 40 mg declarado, sin ficha CIMA ni confirmación oficial. Consulta composición, fabricante y precauciones.',
    availability: 'proximamente',
    published: false,
    purchasable: false,
    informationalPublished: true,
  },
  {
    id: 'M10',
    slug: 'kamagra-oral-jelly',
    name: 'Kamagra Oral Jelly',
    h1: 'Kamagra Oral Jelly: sildenafilo declarado en gel oral',
    category: 'Información sobre sildenafilo',
    image: '/images/products/kamagra-oral-jelly.webp',
    imageAlt: 'Imagen local asignada a la ficha informativa de Kamagra Oral Jelly.',
    shortDescription:
      'Ficha informativa no comercial sobre una presentación en gel de sildenafilo identificada como no autorizada por fuentes regulatorias externas.',
    description: [
      'Kamagra Oral Jelly aparece en documentación de autoridades no españolas como una presentación en gel oral con sildenafilo. La forma de sobres y la dosis declarada deben tratarse como datos de fuentes externas, no como una ficha autorizada en España.',
      'MHRA clasifica los productos Kamagra como no autorizados en Reino Unido. CIMA, por su parte, no devuelve fichas para la denominación «Kamagra» en España.',
      'La ficha reúne solo información con fuente conocida y advierte de que no puede confirmar la dosis exacta del envase, los excipientes ni las condiciones de uso. No incluye lenguaje de venta.',
    ],
    activeIngredient: {
      value: 'Sildenafilo, según fuentes regulatorias externas',
      status: 'verificado',
      detail: 'Composición señalada en avisos oficiales no españoles sobre la familia Kamagra.',
    },
    concentration: {
      value: '100 mg por sobre, declarado en fuente externa',
      status: 'declaracion_de_envase',
      detail: 'La dosis concreta de este formato no está confirmada por CIMA.',
    },
    manufacturer: {
      value: 'Ajanta Pharma, atribuido en catálogos',
      status: 'declaracion_de_envase',
      detail: 'Atribución comercial, no verificada en una ficha regulatoria española.',
    },
    pharmaceuticalForm: {
      value: 'Gel oral en sobre',
      status: 'declaracion_de_envase',
      detail: 'Forma descrita en fuentes externas y catálogos; sin prospecto español.',
    },
    presentation: {
      value: 'Sobres de gel; contenido exacto no verificado en España',
      status: 'sin_verificar',
      detail: 'No hay presentación autorizada consultable en CIMA.',
    },
    authorization: {
      value: 'No autorizado según MHRA; sin ficha CIMA',
      status: 'sin_verificar',
      detail: 'La consulta CIMA por «Kamagra» devuelve 0 resultados.',
    },
    prescription: {
      value: 'Uso sujeto a valoración profesional; dispensación no verificada',
      status: 'sin_verificar',
      detail: 'No se puede acreditar una vía legal de dispensación en España.',
    },
    safety: [
      'El sildenafilo no debe combinarse con nitratos ni con otros inhibidores de PDE5 sin indicación médica.',
      'La presentación en gel no garantiza una dosis diferente ni un inicio de acción más seguro que un comprimido autorizado.',
      'Consultar si existen antecedentes cardiovasculares, hipotensión o alteraciones visuales o auditivas previas.',
      'Al no existir ficha CIMA, no pueden verificarse excipientes, conservantes ni trazabilidad farmacéutica en España.',
    ],
    faqs: [
      {
        question: '¿Kamagra Oral Jelly está autorizado en España?',
        answer: 'CIMA no devuelve fichas para «Kamagra», por lo que no hay autorización verificable.',
      },
      {
        question: '¿Qué dice MHRA?',
        answer: 'MHRA recoge los productos Kamagra como no autorizados en Reino Unido.',
      },
      {
        question: '¿La dosis del sobre está confirmada?',
        answer: 'La referencia externa declara 100 mg, pero no hay confirmación de una ficha española para este formato.',
      },
      {
        question: '¿Por qué no hay botón de compra?',
        answer: 'Porque es una ficha informativa no comercial y no se quiere generar una oferta comercial.',
      },
    ],
    sources: [cimaSource('Kamagra'), mhraSource, hkCustomsSource, aempsSource],
    sections: [
      { h2: 'Formato de Kamagra Oral Jelly', h3: ['Gel oral declarado', 'Sobre y dosis'] },
      { h2: 'Situación de Kamagra Oral Jelly', h3: ['CIMA', 'MHRA'] },
      { h2: 'Seguridad del sildenafilo en gel', h3: ['Combinaciones', 'Dosis y trazabilidad'] },
      { h2: 'Preguntas sobre Kamagra Oral Jelly', h3: [] },
    ],
    keywords: ['Kamagra Oral Jelly', 'sildenafilo gel oral', 'Kamagra no autorizado MHRA', 'CIMA Kamagra 0', 'kamagra jelly información'],
    seoTitle: 'Kamagra Oral Jelly: gel de sildenafilo no autorizado',
    seoDescription:
      'Kamagra Oral Jelly: sildenafilo declarado en gel oral, sin ficha CIMA y clasificado como no autorizado por MHRA.',
    availability: 'proximamente',
    published: false,
    purchasable: false,
    informationalPublished: true,
  },
];

export const medicineBySlug = (slug: string): InformationalMedicine | undefined =>
  informationalMedicines.find(medicine => medicine.slug === slug);

export const publishedInformationalMedicines = informationalMedicines.filter(
  medicine => medicine.informationalPublished,
);

export const previewHref = (slug: string): string => `/informacion-productos/${slug}`;
