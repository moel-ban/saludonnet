import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TopicPage } from '@/components/topic-page';
import { approvedGuideBySlug, approvedGuides } from '@/data/approved-guides';
import { metadataFor } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return approvedGuides.map(guide => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = approvedGuideBySlug((await params).slug);
  return guide ? metadataFor(guide.path) : { title: { absolute: 'Guía no encontrada | saludonnet' }, robots: { index: false, follow: false } };
}

export default async function GuidePage({ params }: Props) {
  const guide = approvedGuideBySlug((await params).slug);
  if (!guide) notFound();

  return <TopicPage {...guide}/>;
}
