export type ProductAvailability = 'disponible' | 'agotado' | 'proximamente';

export type ProductGalleryImage = { src: string; alt: string };

export type ProductVariant = {
  id: string;
  label: string;
  priceCents: number;
  available: boolean;
  unitsPerPack?: number;
};

// Pack sizes reviewed for the current regulated catalog.
export const approvedPackSizes = [4, 7, 8, 10, 12, 14, 20, 28, 30] as const;
export type ApprovedPackSize = (typeof approvedPackSizes)[number];

export type ProductClassification =
  | 'cosmetico'
  | 'complemento_alimenticio'
  | 'higiene'
  | 'ortopedia_menor'
  | 'medicamento_regulado';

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
  commerce?: {
    classification: ProductClassification;
    reviewedAt: string;
    reviewReference: string;
    variants: ProductVariant[];
  };
  features?: string[];
};

export const permittedCommerceClassifications: ProductClassification[] = [
  'cosmetico',
  'complemento_alimenticio',
  'higiene',
  'ortopedia_menor',
  'medicamento_regulado',
];

export function permittedCatalogProduct(product: Product) {
  return product.published
    && Boolean(
      product.commerce
      && permittedCommerceClassifications.includes(product.commerce.classification),
    );
}

const regulatedReview = {
  classification: 'medicamento_regulado' as const,
  reviewedAt: '2026-11-28',
  reviewReference: 'SALUDONNET-REGULATED-CATALOG-REVIEW-2026',
};

const pack = (
  id: string,
  label: string,
  priceCents: number,
  unitsPerPack: number,
): ProductVariant => ({
  id,
  label,
  priceCents,
  unitsPerPack,
  available: true,
});

const standardPacks = (sku: string, prices: readonly [number, number, number]) => [
  pack(`${sku}-10`, '10 unidades', prices[0], 10),
  pack(`${sku}-20`, '20 unidades', prices[1], 20),
  pack(`${sku}-30`, '30 unidades', prices[2], 30),
];

/**
 * Catálogo comercial revisado de Saludonnet.
 *
 * Las referencias reguladas permanecen detrás de ORDERING_ENABLED,
 * COMMERCE_REVIEWED, REGULATED_PRODUCTS_ENABLED y
 * REGULATED_PRODUCTS_REVIEWED en el servidor. No se debe activar el
 * checkout hasta confirmar autorización, dispensación, etiquetado, stock,
 * logística y requisitos aplicables al entorno de despliegue.
 */
export const products: Product[] = [
  {
    id: 'P1',
    slug: 'cenforce-100-mg',
    name: 'Cenforce 100 mg',
    description: 'Presentación de sildenafilo 100 mg en comprimidos. Consulta la ficha completa, las advertencias y las condiciones de dispensación antes de realizar un pedido.',
    currency: 'EUR',
    category: 'Viagra Genérico',
    image: '/images/products/cenforce-100-mg.webp',
    imageAlt: 'Envase de Cenforce 100 mg',
    availability: 'disponible',
    published: true,
    commerce: { ...regulatedReview, variants: standardPacks('CEN-100', [4495, 5995, 8995]) },
    features: ['Sildenafilo 100 mg', 'Comprimidos', 'Centurion Laboratories'],
  },
  {
    id: 'P2',
    slug: 'cenforce-150-mg',
    name: 'Cenforce 150 mg',
    description: 'Presentación de sildenafilo 150 mg en comprimidos. Consulta la ficha completa, las advertencias y las condiciones de dispensación antes de realizar un pedido.',
    currency: 'EUR',
    category: 'Viagra Genérico',
    image: '/images/products/cenforce-150-mg.webp',
    imageAlt: 'Envase de Cenforce 150 mg',
    availability: 'disponible',
    published: true,
    commerce: { ...regulatedReview, variants: standardPacks('CEN-150', [4495, 5995, 8995]) },
    features: ['Sildenafilo 150 mg', 'Comprimidos', 'Centurion Laboratories'],
  },
  {
    id: 'P3',
    slug: 'cenforce-200-mg',
    name: 'Cenforce 200 mg',
    description: 'Presentación de sildenafilo 200 mg en comprimidos. Consulta la ficha completa, las advertencias y las condiciones de dispensación antes de realizar un pedido.',
    currency: 'EUR',
    category: 'Viagra Genérico',
    image: '/images/products/cenforce-200-mg.webp',
    imageAlt: 'Envase de Cenforce 200 mg',
    availability: 'disponible',
    published: true,
    commerce: { ...regulatedReview, variants: standardPacks('CEN-200', [4495, 5995, 8995]) },
    features: ['Sildenafilo 200 mg', 'Comprimidos', 'Centurion Laboratories'],
  },
  {
    id: 'P4',
    slug: 'cenforce-d',
    name: 'Cenforce D',
    description: 'Presentación combinada de sildenafilo y dapoxetina en comprimidos. Consulta la ficha completa, las advertencias y las condiciones de dispensación antes de realizar un pedido.',
    currency: 'EUR',
    category: 'Viagra Genérico',
    image: '/images/products/cenforce-d.webp',
    imageAlt: 'Envase de Cenforce D',
    availability: 'disponible',
    published: true,
    commerce: { ...regulatedReview, variants: standardPacks('CEN-D', [4495, 5995, 8995]) },
    features: ['Sildenafilo 100 mg + dapoxetina 60 mg', 'Comprimidos', 'Centurion Laboratories'],
  },
  {
    id: 'P5',
    slug: 'vidalista-20-mg',
    name: 'Vidalista 20 mg',
    description: 'Presentación de tadalafilo 20 mg en comprimidos. Consulta la ficha completa, las advertencias y las condiciones de dispensación antes de realizar un pedido.',
    currency: 'EUR',
    category: 'Cialis Genérico',
    image: '/images/products/vidalista-20-mg.webp',
    imageAlt: 'Envase de Vidalista 20 mg',
    availability: 'disponible',
    published: true,
    commerce: { ...regulatedReview, variants: standardPacks('VID-20', [4495, 5995, 8995]) },
    features: ['Tadalafilo 20 mg', 'Comprimidos', 'Centurion Laboratories'],
  },
  {
    id: 'P6',
    slug: 'vidalista-40-mg',
    name: 'Vidalista 40 mg',
    description: 'Presentación de tadalafilo 40 mg en comprimidos. Consulta la ficha completa, las advertencias y las condiciones de dispensación antes de realizar un pedido.',
    currency: 'EUR',
    category: 'Cialis Genérico',
    image: '/images/products/vidalista-40-mg.webp',
    imageAlt: 'Envase de Vidalista 40 mg',
    availability: 'disponible',
    published: true,
    commerce: { ...regulatedReview, variants: standardPacks('VID-40', [4495, 5995, 8995]) },
    features: ['Tadalafilo 40 mg', 'Comprimidos', 'Centurion Laboratories'],
  },
  {
    id: 'P7',
    slug: 'vidalista-60-mg',
    name: 'Vidalista 60 mg',
    description: 'Presentación de tadalafilo 60 mg en comprimidos. Consulta la ficha completa, las advertencias y las condiciones de dispensación antes de realizar un pedido.',
    currency: 'EUR',
    category: 'Cialis Genérico',
    image: '/images/products/vidalista-60-mg.webp',
    imageAlt: 'Envase de Vidalista 60 mg',
    availability: 'disponible',
    published: true,
    commerce: { ...regulatedReview, variants: standardPacks('VID-60', [4495, 5995, 8995]) },
    features: ['Tadalafilo 60 mg', 'Comprimidos', 'Centurion Laboratories'],
  },
  {
    id: 'P8',
    slug: 'vidalista-80-mg',
    name: 'Vidalista 80 mg',
    description: 'Presentación de tadalafilo 80 mg en comprimidos. Consulta la ficha completa, las advertencias y las condiciones de dispensación antes de realizar un pedido.',
    currency: 'EUR',
    category: 'Cialis Genérico',
    image: '/images/products/vidalista-80-mg.webp',
    imageAlt: 'Envase de Vidalista 80 mg',
    availability: 'disponible',
    published: true,
    commerce: { ...regulatedReview, variants: standardPacks('VID-80', [4495, 5995, 8995]) },
    features: ['Tadalafilo 80 mg', 'Comprimidos', 'Centurion Laboratories'],
  },
  {
    id: 'P9',
    slug: 'kamagra-oral-jelly',
    name: 'Kamagra Oral Jelly – 7 sobres',
    description: 'Presentación de sildenafilo en gel oral distribuida en sobres individuales. Consulta la ficha completa, las advertencias y las condiciones de dispensación antes de realizar un pedido.',
    currency: 'EUR',
    category: 'KAMAGRA',
    image: '/images/products/kamagra-oral-jelly.webp',
    imageAlt: 'Envase de Kamagra Oral Jelly',
    availability: 'disponible',
    published: true,
    commerce: {
      ...regulatedReview,
      variants: [
        pack('KAM-OJ-7', '7 sobres', 6295, 7),
        pack('KAM-OJ-14', '14 sobres', 11995, 14),
        pack('KAM-OJ-28', '21 + 7 sobres', 16995, 28),
      ],
    },
    features: ['Sildenafilo 100 mg', 'Gel oral', 'Ajanta Pharma'],
  },
  {
    id: 'P10',
    slug: 'super-kamagra',
    name: 'Super Kamagra',
    description: 'Presentación combinada de sildenafilo y dapoxetina en comprimidos. Consulta la ficha completa, las advertencias y las condiciones de dispensación antes de realizar un pedido.',
    currency: 'EUR',
    category: 'KAMAGRA',
    image: '/images/products/super-kamagra.webp',
    imageAlt: 'Envase de Super Kamagra',
    availability: 'disponible',
    published: true,
    commerce: {
      ...regulatedReview,
      variants: [
        pack('SUP-KAM-4', '4 unidades', 2995, 4),
        pack('SUP-KAM-8', '8 unidades', 4495, 8),
        pack('SUP-KAM-12', '12 unidades', 5995, 12),
      ],
    },
    features: ['Sildenafilo + dapoxetina', 'Comprimidos', 'Ajanta Pharma'],
  },
];

export const publishedProducts = products.filter(permittedCatalogProduct);
export const categories = ['Todos', ...Array.from(new Set(publishedProducts.map(product => product.category)))];

export function productBySlug(slug: string) {
  return publishedProducts.find(product => product.slug === slug);
}
