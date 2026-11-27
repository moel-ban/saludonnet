import type { MetadataRoute } from 'next';
import { blogArticles } from '@/data/blog-articles';
import { seoRoutes } from '@/data/seo-routes';
import { STORE } from '@/lib/store';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!STORE.publicBaseUrl) return [];
  const routes: MetadataRoute.Sitemap = seoRoutes.filter(route => route.indexable).map(route => ({
    url: new URL(route.path, STORE.publicBaseUrl as string).toString(),
    changeFrequency: route.path === '/' ? 'weekly' : 'monthly',
    priority: route.path === '/' ? 1 : route.path === '/salud-sexual-masculina' || route.path === '/problemas-de-ereccion' ? 0.9 : route.path.startsWith('/guias/') ? 0.8 : 0.7,
  }));

  const articles: MetadataRoute.Sitemap = blogArticles.filter(article => article.editorialStatus !== 'draft').map(article => ({
    url: new URL(`/blog/${article.slug}`, STORE.publicBaseUrl as string).toString(),
    lastModified: article.updatedAt || article.publishedAt,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...routes, ...articles];
}
