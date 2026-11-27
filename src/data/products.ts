export type ProductAvailability = 'disponible' | 'agotado' | 'proximamente';

export type ProductGalleryImage = { src: string; alt: string };

export type ProductVariant = {
  id: string;
  label: string;
  priceCents: number;
  available: boolean;
  unitsPerPack?: number;
};

export const approvedPackSizes = [10, 20, 30] as const;
export type ApprovedPackSize = (typeof approvedPackSizes)[number];

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price?: number;
  currency: 'EUR';
  category: string;
  image?: string;
  imageAlt?: string;
  gallery?: ProductGalleryImage[];
  availability: ProductAvailability;
  published: boolean;
  // Explicit manual review is required before any product can enter checkout.
  commerce?: {
    classification: 'cosmetico' | 'complemento_alimenticio' | 'higiene' | 'ortopedia_menor';
    reviewedAt: string;
    reviewReference: string;
    variants: ProductVariant[];
  };
  features?: string[];
};

export const permittedCommerceClassifications = ['cosmetico', 'complemento_alimenticio', 'higiene', 'ortopedia_menor'] as const;

export function permittedCatalogProduct(product: Product) {
  return product.published && Boolean(product.commerce
    && permittedCommerceClassifications.includes(product.commerce.classification));
}

/**
 * Borradores visibles del catálogo de saludonnet.
 * Ningún registro puede publicarse para la venta hasta que sus datos comerciales
 * hayan sido verificados y se configure explícitamente `commerce`.
 */
export const products: Product[] = [
  {
    id: 'P1',
    slug: 'gel-limpiador-facial',
    name: 'Gel limpiador facial',
    description: 'Borrador de catálogo para un gel limpiador facial. La marca, el formato, la composición, el precio y la disponibilidad todavía no están verificados.',
    currency: 'EUR',
    category: 'Cuidado facial',
    availability: 'proximamente',
    published: false,
  },
  {
    id: 'P2',
    slug: 'crema-hidratante-facial',
    name: 'Crema hidratante facial',
    description: 'Borrador de catálogo para una crema hidratante facial. La marca, el formato, la composición, el precio y la disponibilidad todavía no están verificados.',
    currency: 'EUR',
    category: 'Cuidado facial',
    availability: 'proximamente',
    published: false,
  },
  {
    id: 'P3',
    slug: 'crema-corporal-hidratante',
    name: 'Crema corporal hidratante',
    description: 'Borrador de catálogo para una crema corporal hidratante. La marca, el formato, la composición, el precio y la disponibilidad todavía no están verificados.',
    currency: 'EUR',
    category: 'Cuidado corporal',
    availability: 'proximamente',
    published: false,
  },
  {
    id: 'P4',
    slug: 'champu-suave',
    name: 'Champú suave',
    description: 'Borrador de catálogo para un champú suave. La marca, el formato, la composición, el precio y la disponibilidad todavía no están verificados.',
    currency: 'EUR',
    category: 'Cuidado capilar',
    availability: 'proximamente',
    published: false,
  },
  {
    id: 'P5',
    slug: 'acondicionador-capilar',
    name: 'Acondicionador capilar',
    description: 'Borrador de catálogo para un acondicionador capilar. La marca, el formato, la composición, el precio y la disponibilidad todavía no están verificados.',
    currency: 'EUR',
    category: 'Cuidado capilar',
    availability: 'proximamente',
    published: false,
  },
  {
    id: 'P6',
    slug: 'gel-de-ducha',
    name: 'Gel de ducha',
    description: 'Borrador de catálogo para un gel de ducha. La marca, el formato, la composición, el precio y la disponibilidad todavía no están verificados.',
    currency: 'EUR',
    category: 'Higiene corporal',
    availability: 'proximamente',
    published: false,
  },
  {
    id: 'P7',
    slug: 'balsamo-labial',
    name: 'Bálsamo labial',
    description: 'Borrador de catálogo para un bálsamo labial. La marca, el formato, la composición, el precio y la disponibilidad todavía no están verificados.',
    currency: 'EUR',
    category: 'Cuidado labial',
    availability: 'proximamente',
    published: false,
  },
  {
    id: 'P8',
    slug: 'crema-de-manos',
    name: 'Crema de manos',
    description: 'Borrador de catálogo para una crema de manos. La marca, el formato, la composición, el precio y la disponibilidad todavía no están verificados.',
    currency: 'EUR',
    category: 'Cuidado de manos',
    availability: 'proximamente',
    published: false,
  },
  {
    id: 'P9',
    slug: 'cepillo-de-dientes',
    name: 'Cepillo de dientes',
    description: 'Borrador de catálogo para un cepillo de dientes. La marca, el formato, las características, el precio y la disponibilidad todavía no están verificados.',
    currency: 'EUR',
    category: 'Higiene bucal',
    availability: 'proximamente',
    published: false,
  },
  {
    id: 'P10',
    slug: 'hilo-dental',
    name: 'Hilo dental',
    description: 'Borrador de catálogo para hilo dental. La marca, el formato, las características, el precio y la disponibilidad todavía no están verificados.',
    currency: 'EUR',
    category: 'Higiene bucal',
    availability: 'proximamente',
    published: false,
  },
];

export const publishedProducts = products.filter(permittedCatalogProduct);
export const categories = ['Todos', ...Array.from(new Set(publishedProducts.map(product => product.category)))];
export function productBySlug(slug: string) {
  return publishedProducts.find(product => product.slug === slug);
}
