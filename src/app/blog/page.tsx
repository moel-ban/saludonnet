import { BlogArticleGrid } from '@/components/blog-article-card';
import { PageBreadcrumb, PageStructuredData } from '@/components/page-seo';
import { blogArticles } from '@/data/blog-articles';
import { metadataFor } from '@/lib/seo';

export const metadata = metadataFor('/blog');

export default function BlogPage() {
  const publishedArticles = blogArticles.filter(article => article.editorialStatus !== 'draft');

  return <>
    <PageStructuredData path="/blog" label="Artículos"/>
    <section className="blog-hero">
      <div className="wrap">
        <PageBreadcrumb label="Artículos"/>
        <span className="kicker dark">ARTÍCULOS SALUDONNET</span>
        <h1>Artículos de salud sexual y bienestar</h1>
        <p>Información clara y revisada sobre salud sexual masculina, bienestar y prevención.</p>
      </div>
    </section>
    <section className="blog-index wrap" aria-label="Artículos de salud sexual y bienestar">
      <BlogArticleGrid articles={publishedArticles}/>
    </section>
  </>;
}
