import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogArticle } from '@/components/blog-article';
import { blogArticleBySlug, blogArticles } from '@/data/blog-articles';
import { absoluteUrl, STORE } from '@/lib/store';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogArticles.map(article => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = blogArticleBySlug((await params).slug);
  if (!article) {
    return { title: { absolute: 'Artículo no encontrado | saludonnet' }, robots: { index: false, follow: false } };
  }

  const path = `/blog/${article.slug}`;
  const isApproved = article.editorialStatus !== 'draft';
  const canIndex = STORE.isPublicSite && isApproved;

  return {
    title: { absolute: article.metaTitle },
    description: article.metaDescription,
    alternates: STORE.isPublicSite ? { canonical: absoluteUrl(path) } : undefined,
    robots: canIndex ? { index: true, follow: true } : { index: false, follow: STORE.isPublicSite },
    openGraph: {
      type: 'article',
      locale: 'es_ES',
      siteName: STORE.name,
      title: article.metaTitle,
      description: article.metaDescription,
      url: canIndex ? absoluteUrl(path) : undefined,
      images: [{
        url: article.featuredImage.src,
        width: article.featuredImage.width,
        height: article.featuredImage.height,
        alt: article.featuredImage.alt,
      }],
      ...(article.publishedAt ? { publishedTime: article.publishedAt } : {}),
      ...(article.updatedAt ? { modifiedTime: article.updatedAt } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: article.metaTitle,
      description: article.metaDescription,
      images: [article.featuredImage.src],
    },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const article = blogArticleBySlug((await params).slug);
  if (!article) notFound();

  return <BlogArticle article={article}/>;
}
