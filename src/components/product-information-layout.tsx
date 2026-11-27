import Link from 'next/link';
import { ArrowLeft, ExternalLink, Info, ShieldCheck } from 'lucide-react';
import { Fragment } from 'react';
import { ProductCard } from './product-card';
import { ProductImage } from './product-image';
import {
  previewHref,
  verificationLabel,
  type InformationalMedicine,
  type VerifiedField,
  type VerificationStatus,
} from '@/data/informational-medicines';
import styles from './product-information-layout.module.css';

type ProductInformationLayoutProps = {
  medicine: InformationalMedicine;
  related: InformationalMedicine[];
};

const fieldRows = (medicine: InformationalMedicine): { label: string; field: VerifiedField }[] => [
  { label: 'Principio activo', field: medicine.activeIngredient },
  { label: 'Concentración', field: medicine.concentration },
  { label: 'Fabricante', field: medicine.manufacturer },
  { label: 'Forma farmacéutica', field: medicine.pharmaceuticalForm },
  { label: 'Presentación', field: medicine.presentation },
  { label: 'Autorización', field: medicine.authorization },
  { label: 'Prescripción', field: medicine.prescription },
];

const statusClass = (status: VerificationStatus): string =>
  status === 'verificado' ? styles.verified : status === 'declaracion_de_envase' ? styles.declared : styles.unverified;

export function ProductInformationLayout({ medicine, related }: ProductInformationLayoutProps) {
  const sectionBodies = [
    medicine.description,
    [
      medicine.activeIngredient.detail ?? medicine.activeIngredient.value,
      medicine.concentration.detail ?? medicine.concentration.value,
    ],
    medicine.safety,
    medicine.faqs.map(faq => faq.answer),
  ];

  return <div className={styles.page} data-informational-only="true" data-medicine-slug={medicine.slug}>
    <nav className={styles.breadcrumb} aria-label="Ruta de navegación">
      <Link href="/">Inicio</Link>
      <span aria-hidden>/</span>
      <Link href="/informacion-productos">Fichas informativas</Link>
      <span aria-hidden>/</span>
      <span aria-current="page">{medicine.name}</span>
    </nav>

    <div className={styles.notice} role="note">
      <Info size={17} aria-hidden/>
      <span>Ficha informativa no comercial. Sin precio, sin compra y sin indexación.</span>
    </div>

    <section className={styles.hero} aria-labelledby="ficha-titulo">
      <div className={styles.imagePanel}>
        <ProductImage src={medicine.image} alt={medicine.imageAlt} sizes="(max-width: 640px) 92vw, (max-width: 1024px) 42vw, 420px" className={styles.image} priority/>
      </div>
      <div className={styles.heroCopy}>
        <span className={styles.eyebrow}>{medicine.category}</span>
        <h1 id="ficha-titulo">{medicine.h1}</h1>
        <p className={styles.lead}>{medicine.shortDescription}</p>
        <dl className={styles.heroFacts}>
          <div>
            <dt>Estado</dt>
            <dd>Ficha informativa</dd>
          </div>
          <div>
            <dt>Comercialización</dt>
            <dd>No disponible para compra</dd>
          </div>
          <div>
            <dt>Imagen</dt>
            <dd>Archivo local asignado a esta ficha</dd>
          </div>
        </dl>
      </div>
    </section>

    {medicine.sections.map((section, sectionIndex) => (
      <section key={section.h2} className={styles.block} aria-labelledby={`seccion-${sectionIndex}`}>
        <h2 id={`seccion-${sectionIndex}`}>{section.h2}</h2>
        {sectionIndex === 0 ? <p className={styles.blockLead}>{medicine.description[0]}</p> : null}
        {section.h3.map((heading, headingIndex) => (
          <Fragment key={heading}>
            <h3>{heading}</h3>
            <p>{sectionBodies[sectionIndex]?.[headingIndex] ?? ''}</p>
          </Fragment>
        ))}
        {sectionIndex === 2 ? <ul className={styles.safetyList}>{medicine.safety.map(item => <li key={item}>{item}</li>)}</ul> : null}
        {sectionIndex === 3 ? <div className={styles.faqList}>{medicine.faqs.map(faq => (
          <details key={faq.question}>
            <summary>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}</div> : null}
      </section>
    ))}

    <section className={styles.block} aria-labelledby="tabla-verificacion">
      <h2 id="tabla-verificacion">Datos verificados y pendientes de {medicine.name}</h2>
      <div className={styles.tableWrap}>
        <table className={styles.factTable}>
          <thead>
            <tr>
              <th scope="col">Campo</th>
              <th scope="col">Dato disponible</th>
              <th scope="col">Grado de prueba</th>
            </tr>
          </thead>
          <tbody>
            {fieldRows(medicine).map(row => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>
                  <strong>{row.field.value}</strong>
                  {row.field.detail ? <span className={styles.fieldDetail}>{row.field.detail}</span> : null}
                </td>
                <td><span className={`${styles.pill} ${statusClass(row.field.status)}`}>{verificationLabel[row.field.status]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    <section className={styles.block} aria-labelledby="fuentes-ficha">
      <h2 id="fuentes-ficha">Fuentes consultadas para {medicine.name}</h2>
      <ul className={styles.sourceList}>
        {medicine.sources.map(source => (
          <li key={source.url + source.label}>
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.label} <ExternalLink size={13} aria-hidden/>
            </a>
            <span>{source.scope}</span>
          </li>
        ))}
      </ul>
    </section>

    <aside className={styles.disclaimer} role="note">
      <ShieldCheck size={18} aria-hidden/>
      <p>La información de esta ficha es documental y no comercial. No sustituye el prospecto de un medicamento autorizado, una prescripción ni el consejo de un profesional sanitario. Ante cualquier duda, consulta con tu médico o farmacéutico.</p>
    </aside>

    <section className={styles.related} aria-labelledby="otras-fichas">
      <h2 id="otras-fichas">Otras fichas informativas</h2>
      <div className={styles.relatedGrid}>
        {related.map(item => (
          <ProductCard
            key={item.id}
            product={{
              id: item.id,
              slug: item.slug,
              name: item.name,
              description: item.shortDescription,
              category: item.category,
              image: item.image,
              imageAlt: item.imageAlt,
              availability: item.availability,
            }}
            informational={{
              href: previewHref(item.slug),
              badge: 'Solo información',
              ingredient: item.activeIngredient.value,
              ingredientStatus: item.activeIngredient.status,
              concentration: item.concentration.value,
              concentrationStatus: item.concentration.status,
            }}
            variant="catalog"
          />
        ))}
      </div>
      <Link className={styles.backLink} href="/informacion-productos">
        <ArrowLeft size={15} aria-hidden/> Volver al índice de fichas
      </Link>
    </section>
  </div>;
}
