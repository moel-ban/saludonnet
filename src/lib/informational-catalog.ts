import type { CardProduct } from '@/components/product-card';
import {
  previewHref,
  publishedInformationalMedicines,
} from '@/data/informational-medicines';

export const informationalCatalog: CardProduct[] =
  publishedInformationalMedicines.map(medicine => ({
    id: medicine.id,
    slug: medicine.slug,
    name: medicine.name,
    description: medicine.shortDescription,
    category: medicine.category,
    image: medicine.image,
    imageAlt: medicine.imageAlt,
    availability: 'proximamente',
    informational: {
      href: previewHref(medicine.slug),
      badge: 'Solo información',
      ingredient: medicine.activeIngredient.value,
      ingredientStatus: medicine.activeIngredient.status,
      concentration: medicine.concentration.value,
      concentrationStatus: medicine.concentration.status,
    },
  }));
