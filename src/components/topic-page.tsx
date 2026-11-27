import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronRight, Info } from 'lucide-react';
import { seoRoute } from '@/data/seo-routes';
import { structuredUrl } from '@/lib/seo';
import { JsonLd } from './json-ld';

type Section = { heading: string; paragraphs: string[] };
type Faq = { question: string; answer: string };
type TopicPageProps = {
  path: string;
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  sections: Section[];
  sources?: { label: string; href: string }[];
  relatedLinks?: { label: string; href: string; description: string }[];
  faqs?: Faq[];
  note?: { title: string; text: string };
};

export function TopicPage({ path, eyebrow, title, lead, image, imageAlt, sections, sources = [], relatedLinks = [], faqs = [], note }: TopicPageProps) {
  const route = seoRoute(path);
  const pageSchema = { '@context': 'https://schema.org', '@type': route.schema, '@id': `${structuredUrl(path)}#webpage`, url: structuredUrl(path), name: route.title, headline: title, description: route.description, inLanguage: 'es-ES', about: route.approvedKeyword || route.subject, publisher: { '@id': `${structuredUrl('/')}#organization` }, isPartOf: { '@id': `${structuredUrl('/')}#website` } };
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'saludonnet', item: structuredUrl('/') },
    ...(path === '/salud-sexual-masculina' ? [] : [{ '@type': 'ListItem', position: 2, name: 'Salud sexual masculina', item: structuredUrl('/salud-sexual-masculina') }]),
    { '@type': 'ListItem', position: path === '/salud-sexual-masculina' ? 2 : 3, name: title, item: structuredUrl(path) },
  ];
  const breadcrumb = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbItems };
  const faqSchema = faqs.length > 0 ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) } : null;

  return <>
    <JsonLd data={[pageSchema, breadcrumb, ...(faqSchema ? [faqSchema] : [])]}/>
    <section className="topic-hero"><div className="wrap"><nav className="breadcrumbs topic-breadcrumbs" aria-label="Ruta de navegación"><Link href="/">Inicio</Link><ChevronRight aria-hidden/>{path !== '/salud-sexual-masculina' && <><Link href="/salud-sexual-masculina">Salud sexual masculina</Link><ChevronRight aria-hidden/></>}<span>{title}</span></nav><div className="topic-hero-grid"><div className="topic-title"><span className="kicker dark">{eyebrow}</span><h1>{title}</h1><p>{lead}</p></div><div className="topic-image rounded-photo"><Image src={image} alt={imageAlt} fill priority sizes="(max-width: 780px) 100vw, 52vw"/></div></div></div></section>
    <section className="topic-body wrap"><aside><span>EN ESTA GUÍA</span>{sections.map((section, index) => <a key={section.heading} href={`#apartado-${index + 1}`}>{section.heading}</a>)}</aside><article>{sections.map((section, index) => <section id={`apartado-${index + 1}`} key={section.heading}><span className="topic-number">0{index + 1}</span><h2>{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</section>)}
      <div className="medical-note"><Info/><div><strong>{note?.title || 'Si el problema persiste'}</strong><p>{note?.text || 'Una consulta puede ayudar a revisar las causas y las posibles interacciones. Ante dolor torácico, pérdida repentina de visión o audición o una erección dolorosa de más de cuatro horas, busca atención urgente.'}</p></div></div>
      {faqs.length > 0 && <section className="topic-faq" aria-labelledby="topic-faq-title"><h2 id="topic-faq-title">Preguntas frecuentes</h2><div className="faq-list">{faqs.map(faq => <details key={faq.question}><summary>{faq.question}<span aria-hidden>+</span></summary><p>{faq.answer}</p></details>)}</div></section>}
      {sources.length > 0 && <div className="topic-sources"><h2>Fuentes consultadas</h2><p>Información utilizada para preparar esta guía:</p>{sources.map(source => <a key={source.href} href={source.href} target="_blank" rel="noreferrer">{source.label} <ArrowRight size={14}/></a>)}</div>}
      {relatedLinks.length > 0 && <nav className="related-guides" aria-label="Guías relacionadas"><h2>Guías relacionadas</h2><div>{relatedLinks.map(item => <Link key={item.href} href={item.href}><strong>{item.label}</strong><span>{item.description}</span><ArrowRight aria-hidden size={15}/></Link>)}</div></nav>}
    </article></section>
    <section className="topic-next"><div className="wrap"><span className="kicker light">SEGUIR INFORMÁNDOTE</span><h2>Tu salud sexual merece una conversación clara</h2><Link className="button button-ivory" href="/faq">Preguntas frecuentes de salud sexual <ArrowRight size={17}/></Link></div></section>
  </>;
}
