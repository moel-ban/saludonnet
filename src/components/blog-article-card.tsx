import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import type { BlogArticle } from '@/data/blog-articles';

function formatPublicationDate(value: string) {
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(value));
}

export function BlogArticleCard({ article }: { article: BlogArticle }) {
  const href = `/blog/${article.slug}`;
  const isDraft = article.editorialStatus === 'draft';

  return <article className="blog-card">
    <Link className="blog-card-image" href={href} aria-label={isDraft ? `Abrir vista previa editorial: ${article.title}` : `Leer ${article.title}`}>
      <Image
        src={article.featuredImage.src}
        alt={article.featuredImage.alt}
        width={article.featuredImage.width}
        height={article.featuredImage.height}
        sizes="(max-width: 780px) 100vw, (max-width: 1080px) 50vw, 33vw"
      />
    </Link>
    <div className="blog-card-copy">
      {isDraft && <p className="blog-category">Borrador editorial · pendiente de revisión</p>}
      {article.publishedAt && <time dateTime={article.publishedAt}>{formatPublicationDate(article.publishedAt)}</time>}
      <h2><Link href={href}>{article.title}</Link></h2>
      <p>{article.summary}</p>
      <Link className="text-link" href={href}>{isDraft ? 'Abrir vista previa editorial' : 'Leer artículo'} <ArrowRight size={15} aria-hidden/></Link>
    </div>
  </article>;
}

export function BlogArticleGrid({ articles }: { articles: readonly BlogArticle[] }) {
  if (articles.length === 0) {
    return <div className="blog-empty-state" role="status">
      <BookOpen aria-hidden/>
      <p>Próximamente encontrarás nuevos artículos sobre salud sexual y bienestar.</p>
    </div>;
  }

  return <div className="blog-card-grid">
    {articles.map(article => <BlogArticleCard article={article} key={article.slug}/>) }
  </div>;
}
