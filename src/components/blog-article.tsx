import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronRight, ExternalLink } from 'lucide-react';
import type { BlogArticle as BlogArticleRecord, BlogArticleParagraph, BlogArticleSection } from '@/data/blog-articles';
import type { Product } from '@/data/products';
import { publishedProducts } from '@/data/products';
import { absoluteUrl } from '@/lib/store';
import { JsonLd } from './json-ld';
import { ProductCard } from './product-card';

function formatPublicationDate(value: string) {
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(value));
}

function ArticleParagraph({ paragraph }: { paragraph: BlogArticleParagraph }) {
  if (typeof paragraph === 'string') return <p>{paragraph}</p>;

  if ('beforeBrand' in paragraph) {
    return <p>{paragraph.beforeBrand}<Link className="blog-brand-link" href="/">saludonnet</Link>{paragraph.afterBrand}</p>;
  }

  return <p>{paragraph.beforeLink}<Link href={paragraph.link.href}>{paragraph.link.label}</Link>{paragraph.afterLink}</p>;
}

function ArticleSection({ section }: { section: BlogArticleSection }) {
  return <section id={section.id}>
    <h2>{section.heading}</h2>
    {section.paragraphs.map((paragraph, index) => <ArticleParagraph paragraph={paragraph} key={`${section.id}-paragraph-${index}`}/>)}

    {section.image && <figure className="blog-section-image">
      <Image
        src={section.image.src}
        alt={section.image.alt}
        width={section.image.width}
        height={section.image.height}
        sizes="(max-width: 820px) 100vw, 760px"
      />
      {section.image.caption && <figcaption>{section.image.caption}</figcaption>}
    </figure>}

    {section.subsections?.map(subsection => <div className="blog-subsection" id={subsection.id} key={subsection.id}>
      <h3>{subsection.heading}</h3>
      {subsection.paragraphs.map((paragraph, index) => <ArticleParagraph paragraph={paragraph} key={`${subsection.id}-paragraph-${index}`}/>)}
    </div>)}

    {section.table && <div className="blog-table-wrap" role="region" aria-label={`Tabla: ${section.heading}`} tabIndex={0}>
      <table>
        <thead><tr>{section.table.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
        <tbody>{section.table.rows.map(row => <tr key={row.approach}>
          <th scope="row">{row.approach}</th>
          <td>{row.description}</td>
          <td>{row.considerations}</td>
        </tr>)}</tbody>
      </table>
    </div>}
  </section>;
}

export function BlogArticle({ article }: { article: BlogArticleRecord }) {
  const path = `/blog/${article.slug}`;
  const relatedProducts = (article.relatedProductSlugs || [])
    .map(slug => publishedProducts.find(product => product.slug === slug))
    .filter((product): product is Product => Boolean(product))
    .slice(0, 3);
  const structuredData: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${absoluteUrl(path)}#article`,
      headline: article.title,
      description: article.metaDescription,
      image: absoluteUrl(article.featuredImage.src),
      articleSection: article.category,
      inLanguage: 'es-ES',
      mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(path) },
      author: { '@type': 'Organization', '@id': `${absoluteUrl('/')}#organization`, name: 'saludonnet' },
      publisher: { '@id': `${absoluteUrl('/')}#organization` },
      ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
      ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Artículos', item: absoluteUrl('/blog') },
        { '@type': 'ListItem', position: 3, name: article.title, item: absoluteUrl(path) },
      ],
    },
  ];

  if (article.faq?.length) {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: article.faq.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }

  const tableOfContents = [
    ...article.content.map(section => ({ id: section.id, label: section.heading })),
    ...(article.faq?.length ? [{ id: 'preguntas-frecuentes', label: 'Preguntas frecuentes' }] : []),
    { id: 'conclusion', label: 'Conclusión' },
    ...(article.relatedProductSlugs ? [{ id: 'productos-relacionados', label: 'Productos relacionados' }] : []),
  ];

  return <>
    <JsonLd data={structuredData}/>
    <article className="blog-detail wrap">
      <nav className="breadcrumbs editorial-breadcrumbs" aria-label="Ruta de navegación">
        <Link href="/">Inicio</Link><ChevronRight aria-hidden/>
        <Link href="/blog">Artículos</Link><ChevronRight aria-hidden/>
        <span>{article.title}</span>
      </nav>

      <header className="blog-detail-header">
        <span className="kicker dark">ARTÍCULOS SALUDONNET</span>
        <p className="blog-category">{article.category}</p>
        <h1>{article.title}</h1>
        <p>{article.summary}</p>
        {article.editorialStatus === 'draft'
          ? <p className="preview-eligibility-note"><strong>Borrador editorial.</strong> Este contenido está pendiente de revisión profesional y no debe interpretarse como consejo médico individual.</p>
          : null}
        <p className="blog-byline">Autor y editor: saludonnet. No consta una revisión clínica profesional.</p>
        {article.publishedAt && <time dateTime={article.publishedAt}>Publicado el {formatPublicationDate(article.publishedAt)}</time>}
      </header>

      <figure className="blog-detail-image">
        <Image
          src={article.featuredImage.src}
          alt={article.featuredImage.alt}
          width={article.featuredImage.width}
          height={article.featuredImage.height}
          sizes="(max-width: 1180px) 100vw, 1120px"
          priority
        />
      </figure>

      <div className="blog-reading-layout">
        <aside className="blog-toc">
          <nav aria-label="Índice del artículo">
            <strong>En este artículo</strong>
            <ol>{tableOfContents.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ol>
          </nav>
        </aside>

        <div className="blog-detail-body">
          <div className="blog-introduction">
            {article.introduction.map((paragraph, index) => <ArticleParagraph paragraph={paragraph} key={`introduction-${index}`}/>)}
          </div>

          {article.content.map(section => <ArticleSection section={section} key={section.id}/>)}

          {article.faq?.length ? <section className="blog-faq" id="preguntas-frecuentes" aria-labelledby="blog-faq-title">
            <h2 id="blog-faq-title">Preguntas frecuentes</h2>
            <div className="faq-list">
              {article.faq.map(item => <details name="article-faq" key={item.question}>
                <summary>{item.question}<span aria-hidden>+</span></summary>
                <p>{item.answer}</p>
              </details>)}
            </div>
          </section> : null}

          <section className="blog-conclusion" id="conclusion">
            <h2>Conclusión</h2>
            {article.conclusion.paragraphs.map((paragraph, index) => <ArticleParagraph paragraph={paragraph} key={`conclusion-${index}`}/>)}
            <Link className="blog-conclusion-link" href={article.conclusion.link.href}>
              <span><strong>{article.conclusion.link.label}</strong>{article.conclusion.link.description && <small>{article.conclusion.link.description}</small>}</span>
              <ArrowRight aria-hidden/>
            </Link>
          </section>

          {article.relatedProductSlugs && <section className="blog-related-products" id="productos-relacionados" aria-labelledby="blog-related-products-title">
            <h2 id="blog-related-products-title">Productos relacionados</h2>
            {relatedProducts.length > 0
              ? <div className="blog-product-grid">{relatedProducts.map(product => <ProductCard product={product} key={product.id}/>)}</div>
              : <p className="blog-products-empty">En este momento no hay productos de parafarmacia publicados que podamos relacionar responsablemente con este contenido.</p>}
          </section>}

          {article.internalLinks.length > 0 && <section className="blog-related-links" aria-labelledby="blog-related-title">
            <h2 id="blog-related-title">Artículos y guías relacionados</h2>
            <div>{article.internalLinks.map(link => <Link href={link.href} key={link.href}>
              <span><strong>{link.label}</strong>{link.description && <small>{link.description}</small>}</span>
              <ArrowRight aria-hidden/>
            </Link>)}</div>
          </section>}

          {article.sources?.length ? <section className="blog-sources" aria-labelledby="blog-sources-title">
            <h2 id="blog-sources-title">Fuentes consultadas</h2>
            <p>Contenido educativo contrastado con información sanitaria institucional y guías clínicas. Última actualización editorial: {article.updatedAt ? formatPublicationDate(article.updatedAt) : 'sin fecha indicada'}. No consta una revisión clínica profesional.</p>
            <ul>{article.sources.map(source => <li key={source.href}>
              <a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}<ExternalLink size={14} aria-hidden/></a>
            </li>)}</ul>
          </section> : null}
        </div>
      </div>
    </article>
  </>;
}
