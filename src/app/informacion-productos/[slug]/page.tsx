import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductInformationLayout } from '@/components/product-information-layout';
import {
  medicineBySlug,
  publishedInformationalMedicines,
} from '@/data/informational-medicines';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedInformationalMedicines.map(medicine => ({ slug: medicine.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const medicine = medicineBySlug(slug);
  if (!medicine?.informationalPublished) {
    return {
      title: { absolute: 'Ficha informativa no encontrada | saludonnet' },
      robots: { index: false, follow: false },
    };
  }
  return {
    title: { absolute: `${medicine.seoTitle} | saludonnet` },
    description: medicine.seoDescription,
    robots: { index: false, follow: false },
  };
}

export default async function InformationalProductPage({ params }: Props) {
  const { slug } = await params;
  const medicine = medicineBySlug(slug);
  if (!medicine?.informationalPublished) notFound();
  const related = publishedInformationalMedicines
    .filter(candidate => candidate.slug !== medicine.slug)
    .slice(0, 3);
  return <ProductInformationLayout medicine={medicine} related={related}/>;
}
