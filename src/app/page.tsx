import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Clock3,
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { CartProvider } from "@/components/cart-provider";
import { JsonLd } from "@/components/json-ld";
import { metadataFor } from "@/lib/seo";
import { storefrontCategories, storefrontProducts } from "@/lib/commerce/catalog";

const Link = "a";

export const metadata: Metadata = metadataFor("/");

const topicLinks = [
  {
    href: "/problemas-de-ereccion",
    title: "Qué es la disfunción eréctil",
    copy: "Definición, contexto general y motivos para solicitar una valoración.",
  },
  {
    href: "/guias/causas-de-la-disfuncion-erectil",
    title: "Causas de la disfunción eréctil",
    copy: "Factores físicos, emocionales y relacionados con medicamentos.",
  },
  {
    href: "/guias/cuando-consultar-al-urologo",
    title: "Cuándo consultar al urólogo",
    copy: "Señales para pedir valoración y datos útiles para preparar la consulta.",
  },
  {
    href: "/guias/salud-cardiovascular-masculina",
    title: "Salud cardiovascular masculina",
    copy: "Circulación, factores de riesgo y seguimiento profesional.",
  },
  {
    href: "/guias/efectos-secundarios-de-medicamentos",
    title: "Efectos secundarios de medicamentos",
    copy: "Dónde consultar información oficial y cómo actuar ante una sospecha.",
  },
  {
    href: "/guias/como-verificar-un-medicamento-en-cima",
    title: "Cómo verificar un medicamento en CIMA",
    copy: "Pasos para contrastar la identidad, el prospecto y la ficha técnica.",
  },
];

const homepageFaqs = [
  [
    "¿Qué diferencia hay entre Viagra y sildenafilo?",
    "Viagra es una marca comercial y sildenafilo es su principio activo. También existen genéricos. La concentración, el formato y algunos componentes pueden variar, por lo que conviene comprobar los datos de cada presentación.",
  ],
  [
    "¿Sildenafilo y tadalafilo son lo mismo?",
    "No. Son principios activos distintos del mismo grupo farmacológico. Se diferencian sobre todo en el inicio, la duración y la influencia de los alimentos, aunque comparten precauciones importantes.",
  ],
  [
    "¿Cuándo conviene consultar por problemas de erección?",
    "Una dificultad ocasional puede relacionarse con el contexto. Si se repite, preocupa, afecta al bienestar o aparece junto a otros síntomas, conviene pedir una valoración para estudiar posibles causas físicas, emocionales o relacionadas con medicamentos.",
  ],
  [
    "¿Qué precauciones tienen estos tratamientos?",
    "Sildenafilo y tadalafilo no deben combinarse con nitratos ni riociguat y pueden interactuar con otros medicamentos. La salud cardiovascular, la tensión arterial y los tratamientos habituales también influyen en su seguridad.",
  ],
  [
    "¿Estos medicamentos producen una erección automática?",
    "No. Necesitan estimulación sexual para favorecer la respuesta eréctil. Tampoco aumentan por sí solos el deseo sexual ni resuelven todas las causas de la disfunción eréctil.",
  ],
  [
    "¿La comida influye en estos medicamentos?",
    "Una comida abundante o rica en grasa puede retrasar el inicio del sildenafilo. En el tadalafilo, los alimentos no modifican de forma relevante la absorción.",
  ],
  [
    "¿Por qué es importante una valoración médica?",
    "Porque una dificultad persistente puede tener causas físicas, emocionales o relacionadas con otros medicamentos. Revisar los antecedentes y las posibles interacciones ayuda a encontrar una explicación y evitar riesgos.",
  ],
];

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homepageFaqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <section className="store-hero">
        <Image
          className="store-hero-image"
          src="/images/hero/hero-pareja-bienestar.webp"
          alt="Pareja adulta conversando sobre bienestar y salud sexual"
          fill
        fetchPriority="high"
        loading="eager"
        quality={60}
          sizes="100vw"
        />
        <div className="store-hero-overlay" />
        <div className="wrap store-hero-inner">
          <div className="store-hero-copy">
            <span className="kicker">CATÁLOGO SALUDONNET · ESPAÑA</span>
             <h1>Salud sexual masculina y disfunción eréctil | saludonnet</h1>
             <p>
               Explora información sobre salud sexual masculina y bienestar
               sexual masculino, además del catálogo de cuidado personal y
               parafarmacia sujeto a revisión.
            </p>
            <div className="hero-actions">
              <Link href="/shop" className="button button-bronze">
                Explorar catálogo <ArrowRight size={17} />
              </Link>
              <Link
                href="/salud-sexual-masculina"
                className="text-link text-link-light"
              >
                Guía de salud masculina <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="store-trust" aria-labelledby="how-it-works-heading">
        <div className="wrap">
          <h2 className="store-trust-heading" id="how-it-works-heading">Cómo funciona</h2>
          <div className="store-trust-grid">
          <div>
            <Banknote aria-hidden="true" />
            <p>
              <strong>Pago contra reembolso</strong>
              Pagas en efectivo al recibir el pedido. Sin tarjeta, sin pago previo.
            </p>
          </div>
          <div>
            <Clock3 aria-hidden="true" />
            <p>
              <strong>Envío en 24 h</strong>
              Días laborables desde la confirmación del pedido.
            </p>
          </div>
          <div>
            <BadgeCheck aria-hidden="true" />
            <p>
              <strong>Información verificada</strong>
              Cada ficha incluye principio activo, concentración, fabricante y formato.
            </p>
          </div>
        </div>
        </div>
      </section>

      <section className="store-section selection-section">
        <div className="wrap">
          <div className="store-heading">
            <div>
              <span className="kicker dark">SELECCIÓN DESTACADA</span>
              <h2>Descubre nuestros productos</h2>
            </div>
            <p>
              Productos de cuidado personal y parafarmacia con precios claros y
              pago contra reembolso.
            </p>
          </div>
          <nav
            className="catalog-category-nav"
            aria-label="Categorías del catálogo"
          >
            {storefrontCategories.map((category) => (
              <Link
                key={category}
                href={
                  category === "Todos"
                    ? "/shop"
                    : `/shop?categoria=${encodeURIComponent(category)}`
                }
              >
                {category}
              </Link>
            ))}
          </nav>
          <CartProvider>
            <div className="product-grid">
              {storefrontProducts.map((product) => (
                <ProductCard key={product.id} product={product}/>
              ))}
            </div>
            {!storefrontProducts.length && <div className="catalog-empty compact"><h3>Catálogo en preparación</h3><p>No hay productos publicados hasta que sus datos, precio y disponibilidad hayan sido verificados.</p></div>}
          </CartProvider>
          <Link href="/shop" className="catalog-more-link">
            Ver catálogo{" "}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="store-section wrap home-topics">
        <div className="store-heading">
          <div>
            <span className="kicker dark">GUÍAS PRINCIPALES</span>
            <h2>Guías de saludonnet para entender cada tema</h2>
          </div>
          <p>
            Empieza por la duda que quieras resolver y avanza entre recursos
            relacionados sin perder de vista las fuentes oficiales.
          </p>
        </div>
        <div className="topic-link-grid">
          {topicLinks.map((item) => (
            <Link key={item.href} href={item.href} className="topic-link-card">
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <span>
                Consultar guía <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="commercial-split wrap home-ed-section">
        <div className="commercial-photo rounded-photo">
          <Image
            src="/images/lifestyle/hombre-bienestar-personal.webp"
            alt="Hombre adulto reflexionando sobre su salud"
            fill
            sizes="(max-width: 780px) 100vw, 55vw"
          />
        </div>
        <div className="commercial-copy">
          <span className="kicker dark">COMPRENDER ANTES DE DECIDIR</span>
           <h2>Disfunción eréctil: tratamientos e información</h2>
          <p>
            La disfunción eréctil describe una dificultad persistente para
            conseguir o mantener una erección suficiente para una actividad
            sexual satisfactoria. No es lo mismo que una experiencia aislada
            asociada al cansancio, el estrés, el alcohol o un momento de
            presión.
          </p>
          <p>
            Cuando el problema se repite pueden intervenir factores vasculares,
            neurológicos, hormonales, emocionales, relacionales o relacionados
            con otros medicamentos. A veces coinciden varias causas, por lo que
            intentar identificar una sola mediante síntomas generales puede
            resultar engañoso.
          </p>
          <p>
             Una evaluación permite revisar la salud general, los tratamientos
             habituales y el contexto personal. Los medicamentos para la
             disfunción eréctil y los medicamentos para la impotencia masculina
             requieren valoración y receta; el tratamiento del deterioro de la
             función eréctil y el tratamiento de la impotencia masculina
             dependen de la causa y de cada situación. La información sobre
             medicamentos para la disfunción eréctil en España debe distinguir
             los medicamentos sujetos a receta de cualquier producto no
             verificado. No implica que exista una enfermedad concreta, pero
             ayuda a no pasar por alto factores relevantes y a valorar opciones
             seguras.
          </p>
          <Link href="/problemas-de-ereccion" className="button button-green">
            Saber qué es la disfunción eréctil <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="home-medicines">
        <div className="wrap home-medicine-grid">
          <article>
            <span className="kicker light">MARCA Y PRINCIPIO ACTIVO</span>
             <h2>Medicamentos para la disfunción eréctil: Viagra y Sildenafilo</h2>
            <p>
              Viagra es una marca comercial cuyo principio activo es el
              sildenafilo, también llamado <i>sildenafil</i> en nomenclatura
              internacional. Pueden existir medicamentos genéricos autorizados,
              pero el nombre, la presentación y la dosis deben comprobarse en
              cada caso.
            </p>
            <p>
              El sildenafilo inhibe una enzima denominada PDE5 y favorece la
              respuesta natural relacionada con el flujo sanguíneo. Necesita
              estimulación sexual para actuar: no produce una erección
              automática, no aumenta por sí solo el deseo y no corrige todas las
              causas de los problemas de erección.
            </p>
            <p>
              Entre sus precauciones destaca la contraindicación con nitratos
              por el riesgo de una bajada peligrosa de la tensión arterial.
               También puede interactuar con otros medicamentos, por lo que es
               importante tener en cuenta los tratamientos que ya se utilizan.
             </p>
             <p>
               Las consultas sobre Viagra precio en España o Sildenafilo precio
               en farmacia deben referirse a una presentación concreta y
               confirmarse en una oficina de farmacia. Estos medicamentos están
               sujetos a receta y no se ofrecen compras online de medicamentos
               de prescripción.
             </p>
            <div className="home-inline-links">
              <Link href="/viagra">
                Información sobre Viagra <ArrowRight size={14} />
              </Link>
              <Link href="/sildenafilo">
                Guía del sildenafilo <ArrowRight size={14} />
              </Link>
            </div>
          </article>
          <article>
            <span className="kicker light">PERFIL DIFERENTE</span>
             <h2>Tratamientos para la disfunción eréctil: Tadalafilo y Cialis</h2>
            <p>
              Tadalafilo es el principio activo y Cialis es una de sus marcas
              comerciales. Pertenece al mismo grupo farmacológico que el
              sildenafilo, pero tarda y permanece activo durante periodos
              diferentes.
            </p>
            <p>
              En Cialis de 10 y 20 mg, el efecto puede comenzar desde los 30
              minutos y seguir disponible hasta 36 horas. Esa ventana no
              significa una erección continua: sigue siendo necesaria la
              estimulación sexual.
            </p>
            <p>
              Las contraindicaciones del tadalafilo incluyen también el uso
              conjunto con nitratos. La salud cardiovascular, la tensión
              arterial, la función renal o hepática y otros tratamientos pueden
              influir en su idoneidad. Por eso no existe una opción
               universalmente mejor.
             </p>
             <p>
               Para consultar Tadalafilo precio en farmacia hay que comprobar la
               presentación exacta y acudir a un canal legal de dispensación.
               La información de saludonnet es orientativa y no sustituye una
               valoración médica.
             </p>
            <div className="home-inline-links">
              <Link href="/tadalafilo">
                Consultar tadalafilo y Cialis <ArrowRight size={14} />
              </Link>
              <Link href="/sildenafilo-vs-tadalafilo">
                Ver diferencias entre tratamientos <ArrowRight size={14} />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="wrap home-comparison">
        <div className="home-section-intro">
          <span className="kicker dark">COMPARACIÓN RESPONSABLE</span>
           <h2>Tratamientos para la disfunción eréctil: comparación responsable</h2>
          <p>
            El sildenafilo y el tadalafilo son dos principios activos utilizados
            para tratar los problemas de erección. Aunque tienen un objetivo
            similar, presentan diferencias en el tiempo de acción y la duración
            de sus efectos. Aquí puedes conocer sus características principales.
          </p>
        </div>
        <div className="comparison-scroll">
          <table>
            <caption className="sr-only">
              Comparación general entre sildenafilo y tadalafilo
            </caption>
            <thead>
              <tr>
                <th scope="col">Característica</th>
                <th scope="col">Sildenafilo</th>
                <th scope="col">Tadalafilo</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Relación con marcas</th>
                <td>
                  Principio activo de Viagra y otras presentaciones autorizadas.
                </td>
                <td>
                  Principio activo de Cialis y otras presentaciones autorizadas.
                </td>
              </tr>
              <tr>
                <th scope="row">Estimulación sexual</th>
                <td>Necesaria para favorecer la respuesta eréctil.</td>
                <td>También necesaria; no actúa como estimulante sexual.</td>
              </tr>
              <tr>
                <th scope="row">Perfil temporal</th>
                <td>
                  Suele empezar entre 30 y 60 minutos; en estudios mantuvo
                  capacidad de respuesta a las 4–5 horas.
                </td>
                <td>
                  Puede empezar desde los 30 minutos y seguir siendo efectivo
                  hasta 36 horas.
                </td>
              </tr>
              <tr>
                <th scope="row">Alimentos</th>
                <td>Una comida rica en grasa puede retrasar su absorción.</td>
                <td>
                  Los alimentos no afectan de forma relevante a su absorción.
                </td>
              </tr>
              <tr>
                <th scope="row">Precaución compartida</th>
                <td colSpan={2}>
                  No combinar con nitratos ni riociguat. Revisar antecedentes,
                  interacciones y otros tratamientos en uso.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="comparison-note">
          La duración farmacológica no equivale a una erección durante todo ese
          tiempo. Conoce el contexto completo en la{" "}
          <Link href="/sildenafilo-vs-tadalafilo">
            comparación entre sildenafilo y tadalafilo
          </Link>
          .
        </p>
      </section>

      <section className="home-safety home-product-guide">
        <div className="wrap home-safety-grid">
          <div>
            <span className="kicker dark">PRODUCTOS Y PRESENTACIONES</span>
            <h2>Conoce mejor los productos de saludonnet</h2>
            <p>
              En saludonnet puedes explorar diferentes presentaciones y
              concentraciones, consultar las características de cada producto y
              encontrar información práctica sobre salud sexual masculina.
            </p>
            <p>
              Utiliza los filtros del catálogo para buscar por nombre o
              presentación. En las guías puedes conocer las diferencias entre
              principios activos, la influencia de los alimentos y las
              precauciones más importantes.
            </p>
            <Link href="/shop" className="button button-green">
              Explorar todos los productos <ArrowRight size={17} />
            </Link>
          </div>
          <aside aria-label="Accesos útiles sobre productos">
            <h3>Encuentra lo que buscas</h3>
            <p>
              Compara los dos principios activos más consultados o revisa sus
              características por separado.
            </p>
            <Link href="/sildenafilo">Conocer el sildenafilo <ArrowRight size={13} /></Link>
            <Link href="/tadalafilo">Conocer el tadalafilo <ArrowRight size={13} /></Link>
            <Link href="/sildenafilo-vs-tadalafilo">Comparar ambos principios activos <ArrowRight size={13} /></Link>
            <Link href="/faq">Resolver dudas frecuentes <ArrowRight size={13} /></Link>
          </aside>
        </div>
      </section>

      <section className="connection-banner">
        <div className="wrap connection-grid">
          <div className="connection-copy">
            <span className="kicker light">BIENESTAR Y RELACIONES</span>
             <h2>Salud sexual masculina y bienestar sexual masculino</h2>
             <p>
               La salud sexual masculina forma parte del bienestar general. El
               bienestar sexual masculino incluye el deseo sexual masculino, la
               libido masculina, el rendimiento sexual masculino y la salud
               íntima masculina. El sueño, la actividad física, el tabaco, el
               alcohol, la salud cardiovascular y el estado emocional pueden
               influir, aunque ningún cambio de hábitos garantiza resolver por
               sí solo una dificultad concreta.
            </p>
            <p>
              Los problemas de erección también pueden afectar a la confianza y
              generar presión en la relación. Hablar desde la propia
              experiencia, escuchar y evitar convertir cada encuentro en una
              prueba puede facilitar que ambas personas afronten la situación
              con menos culpa.
            </p>
            <p>
              Si el malestar persiste, interfiere en la relación o se acompaña
              de otros síntomas, busca apoyo profesional. La atención puede
              incluir la valoración médica y, cuando resulte apropiado, apoyo
              psicológico o sexológico acreditado.
            </p>
            <div className="home-inline-links light">
              <Link href="/salud-sexual-masculina">
                Guía de salud sexual <ArrowRight size={14} />
              </Link>
              <Link href="/relaciones-de-pareja">
                Comunicación en pareja <ArrowRight size={14} />
              </Link>
            </div>
          </div>
          <div className="connection-photo">
            <Image
              src="/images/lifestyle/pareja-conexion.webp"
              alt="Pareja adulta conversando con cercanía en casa"
              fill
              sizes="(max-width: 780px) 100vw, 55vw"
            />
          </div>
        </div>
      </section>

      <section className="faq-home wrap">
        <div className="faq-intro">
          <span className="kicker dark">DUDAS HABITUALES</span>
          <h2>Preguntas frecuentes sobre salud sexual en saludonnet</h2>
          <p>
            Respuestas breves para orientar la lectura. Consulta las guías
            enlazadas y las fuentes oficiales para ampliar cada tema.
          </p>
          <Link className="text-link" href="/faq">
            Ver todas las preguntas frecuentes <ArrowRight size={15} />
          </Link>
        </div>
        <div className="faq-list">
          {homepageFaqs.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <span aria-hidden>+</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="sales-final">
        <div className="wrap">
          <span className="kicker dark">INFORMACIÓN, FUENTES Y LÍMITES</span>
          <h2>Explora información de salud sexual con saludonnet</h2>
          <p>
            Utiliza estas guías para comparar conceptos, reconocer precauciones
            importantes y preparar tus preguntas antes de una consulta.
          </p>
          <div className="closing-links">
            <Link
              href="/salud-sexual-masculina"
              className="button button-green"
            >
              Empezar por la guía principal <ArrowRight size={17} />
            </Link>
            <Link href="/about" className="text-link">
              Conocer el enfoque editorial <ArrowRight size={15} />
            </Link>
            <Link href="/guias/farmacia-online-autorizada-espana" className="text-link">
              Verificar una farmacia online autorizada <ArrowRight size={15} />
            </Link>
            <a href="https://cima.aemps.es/" className="text-link" target="_blank" rel="noreferrer">
              Consultar CIMA de la AEMPS <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
