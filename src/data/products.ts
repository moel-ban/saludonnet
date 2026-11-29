export type ProductAvailability = 'disponible' | 'agotado' | 'proximamente';

export type ProductGalleryImage = { src: string; alt: string };

export type ProductVariant = {
  id: string;
  sku?: string;
  label: string;
  priceCents: number;
  compareAtPriceCents?: number;
  available: boolean;
  stock?: number;
  unitsPerPack?: number;
  isDefault?: boolean;
  position?: number;
};

export const approvedPackSizes = [4, 7, 8, 10, 12, 14, 20, 28, 30, 60, 90, 120, 180] as const;
export type ApprovedPackSize = (typeof approvedPackSizes)[number];

export type ProductClassification = 'cosmetico' | 'complemento_alimenticio' | 'higiene' | 'ortopedia_menor' | 'medicamento_regulado';
export type ProductAttribute = readonly [string, string];

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription?: string;
  longDescription?: string;
  price?: number;
  currency: 'EUR';
  category: string;
  categorySlug?: string;
  secondaryCategory?: string;
  secondaryCategorySlug?: string;
  sku?: string;
  ingredients?: string;
  concentration?: string;
  format?: string;
  manufacturer?: string;
  image?: string;
  imageAlt?: string;
  gallery?: ProductGalleryImage[];
  attributes?: readonly ProductAttribute[];
  related?: readonly string[];
  seoTitle?: string;
  seoDescription?: string;
  canonicalPath?: string;
  status?: string;
  visibility?: string;
  featured?: boolean;
  badge?: string;
  saleEnabled?: boolean;
  prescriptionRequired?: boolean;
  availability: ProductAvailability;
  published: boolean;
  commerce?: { classification: ProductClassification; reviewedAt: string; reviewReference: string; variants: ProductVariant[] };
  features?: string[];
};

export const permittedCommerceClassifications: ProductClassification[] = ['cosmetico', 'complemento_alimenticio', 'higiene', 'ortopedia_menor', 'medicamento_regulado'];

export function permittedCatalogProduct(product: Product) {
  return product.published && Boolean(product.commerce && permittedCommerceClassifications.includes(product.commerce.classification));
}

/** Catálogo sincronizado con el catálogo actual de Meravia Farma. */
export const products: Product[] = [
  {
    "id": "P1",
    "slug": "cenforce-100-mg",
    "name": "Cenforce 100 mg",
    "description": "Cenforce 100 mg contiene sildenafilo 100 mg por comprimido. Es la concentración de referencia de la gama Cenforce, fabricada por Centurion Laboratories, disponible en packs de 10, 20 y 30 unidades.",
    "shortDescription": "Cenforce 100 mg contiene sildenafilo 100 mg por comprimido. Es la concentración de referencia de la gama Cenforce, fabricada por Centurion Laboratories, disponible en packs de 10, 20 y 30 unidades.",
    "longDescription": "<h2>¿Qué es Cenforce 100 mg?</h2><p>Cenforce 100 mg es una presentación que contiene Sildenafilo 100 mg y se comercializa en formato de comprimidos. La información de esta ficha es de carácter informativo y no sustituye la valoración de un profesional sanitario.</p><p>El fabricante indicado en el catálogo es Centurion Laboratories. Antes de utilizar cualquier producto, comprueba la composición, las advertencias y las condiciones de dispensación aplicables.</p><h2>Información de seguridad</h2><p>No utilices este producto si tienes alergia a alguno de sus componentes. Consulta con un médico o farmacéutico si estás embarazada, en periodo de lactancia, tomas otros medicamentos o tienes alguna condición de salud.</p><h2>Uso responsable</h2><p>Los medicamentos sujetos a prescripción no deben adquirirse por internet sin la intervención de un profesional sanitario. Meravia Farma mantiene este catálogo con finalidad informativa y no habilita la venta de productos sujetos a prescripción.</p>",
    "price": 44.95,
    "currency": "EUR",
    "category": "Viagra Genérico",
    "categorySlug": "viagra-generico",
    "sku": "CEN-100",
    "ingredients": "Sildenafilo 100 mg",
    "concentration": "100 mg",
    "format": "Comprimidos",
    "manufacturer": "Centurion Laboratories",
    "image": "/images/products/cenforce-100-mg.webp",
    "imageAlt": "Cenforce 100 mg",
    "attributes": [
      [
        "Producto",
        "Cenforce 100 mg"
      ],
      [
        "Principio activo",
        "Sildenafilo"
      ],
      [
        "Concentración",
        "100 mg"
      ],
      [
        "Fabricante",
        "Centurion Laboratories"
      ],
      [
        "Formato",
        "Comprimidos"
      ],
      [
        "Presentaciones",
        "10 uds · 20 uds · 30 + 10 GRATIS"
      ]
    ],
    "related": [
      "cenforce-150-mg",
      "cenforce-200-mg",
      "cenforce-d"
    ],
    "seoTitle": "Cenforce 100 mg: información, composición y presentaciones | Meravia Farma",
    "seoDescription": "Cenforce 100 mg con sildenafilo 100 mg. Consulta formatos, composición, fabricante y disponibilidad informativa.",
    "canonicalPath": "/parafarmacia/viagra-generico/cenforce-100-mg",
    "status": "ACTIVE",
    "visibility": "PUBLIC",
    "featured": true,
    "badge": "Oferta",
    "saleEnabled": true,
    "prescriptionRequired": false,
    "availability": "disponible",
    "published": true,
    "commerce": {
      "classification": "medicamento_regulado",
      "reviewedAt": "2026-11-28",
      "reviewReference": "SALUDONNET-REGULATED-CATALOG-REVIEW-2026",
      "variants": [
        {
          "id": "CEN-100-10",
          "sku": "CEN-100-10",
          "label": "10 Unidades",
          "priceCents": 4495,
          "compareAtPriceCents": 6400,
          "available": true,
          "stock": 60,
          "unitsPerPack": 10,
          "isDefault": false,
          "position": 0
        },
        {
          "id": "CEN-100-20",
          "sku": "CEN-100-20",
          "label": "20 Unidades",
          "priceCents": 5995,
          "compareAtPriceCents": 7995,
          "available": true,
          "stock": 48,
          "unitsPerPack": 20,
          "isDefault": true,
          "position": 1
        },
        {
          "id": "CEN-100-30",
          "sku": "CEN-100-30",
          "label": "30 Unidades",
          "priceCents": 8995,
          "compareAtPriceCents": 11995,
          "available": true,
          "stock": 30,
          "unitsPerPack": 30,
          "isDefault": false,
          "position": 2
        }
      ]
    },
    "features": [
      "Sildenafilo 100 mg",
      "Comprimidos",
      "Centurion Laboratories"
    ]
  },
  {
    "id": "P2",
    "slug": "cenforce-150-mg",
    "name": "Cenforce 150 mg",
    "description": "Cenforce 150 mg contiene sildenafilo 150 mg por comprimido, fabricado por Centurion Laboratories. Concentración superior de la gama Cenforce, disponible en packs de 10, 20 y 30 unidades.",
    "shortDescription": "Cenforce 150 mg contiene sildenafilo 150 mg por comprimido, fabricado por Centurion Laboratories. Concentración superior de la gama Cenforce, disponible en packs de 10, 20 y 30 unidades.",
    "longDescription": "<h2>¿Qué es Cenforce 150 mg?</h2><p>Cenforce 150 mg es una presentación que contiene Sildenafilo 150 mg y se comercializa en formato de comprimidos. La información de esta ficha es de carácter informativo y no sustituye la valoración de un profesional sanitario.</p><p>El fabricante indicado en el catálogo es Centurion Laboratories. Antes de utilizar cualquier producto, comprueba la composición, las advertencias y las condiciones de dispensación aplicables.</p><h2>Información de seguridad</h2><p>No utilices este producto si tienes alergia a alguno de sus componentes. Consulta con un médico o farmacéutico si estás embarazada, en periodo de lactancia, tomas otros medicamentos o tienes alguna condición de salud.</p><h2>Uso responsable</h2><p>Los medicamentos sujetos a prescripción no deben adquirirse por internet sin la intervención de un profesional sanitario. Meravia Farma mantiene este catálogo con finalidad informativa y no habilita la venta de productos sujetos a prescripción.</p>",
    "price": 44.95,
    "currency": "EUR",
    "category": "Viagra Genérico",
    "categorySlug": "viagra-generico",
    "sku": "CEN-150",
    "ingredients": "Sildenafilo 150 mg",
    "concentration": "150 mg",
    "format": "Comprimidos",
    "manufacturer": "Centurion Laboratories",
    "image": "/images/products/cenforce-150-mg.webp",
    "imageAlt": "Cenforce 150 mg",
    "attributes": [
      [
        "Producto",
        "Cenforce 150 mg"
      ],
      [
        "Principio activo",
        "Sildenafilo"
      ],
      [
        "Concentración",
        "150 mg"
      ],
      [
        "Fabricante",
        "Centurion Laboratories"
      ],
      [
        "Formato",
        "Comprimidos"
      ],
      [
        "Presentaciones",
        "10 uds · 20 uds · 30 + 10 GRATIS"
      ]
    ],
    "related": [
      "cenforce-100-mg",
      "cenforce-200-mg",
      "cenforce-d"
    ],
    "seoTitle": "Cenforce 150 mg: información, composición y presentaciones | Meravia Farma",
    "seoDescription": "Cenforce 150 mg con sildenafilo 150 mg. Consulta formatos, composición, fabricante y disponibilidad informativa.",
    "canonicalPath": "/parafarmacia/viagra-generico/cenforce-150-mg",
    "status": "ACTIVE",
    "visibility": "PUBLIC",
    "featured": false,
    "badge": "Oferta",
    "saleEnabled": true,
    "prescriptionRequired": false,
    "availability": "disponible",
    "published": true,
    "commerce": {
      "classification": "medicamento_regulado",
      "reviewedAt": "2026-11-28",
      "reviewReference": "SALUDONNET-REGULATED-CATALOG-REVIEW-2026",
      "variants": [
        {
          "id": "CEN-150-10",
          "sku": "CEN-150-10",
          "label": "10 Unidades",
          "priceCents": 4495,
          "compareAtPriceCents": 6400,
          "available": true,
          "stock": 60,
          "unitsPerPack": 10,
          "isDefault": false,
          "position": 0
        },
        {
          "id": "CEN-150-20",
          "sku": "CEN-150-20",
          "label": "20 Unidades",
          "priceCents": 5995,
          "compareAtPriceCents": 7995,
          "available": true,
          "stock": 48,
          "unitsPerPack": 20,
          "isDefault": true,
          "position": 1
        },
        {
          "id": "CEN-150-30",
          "sku": "CEN-150-30",
          "label": "30 Unidades",
          "priceCents": 8995,
          "compareAtPriceCents": 11995,
          "available": true,
          "stock": 30,
          "unitsPerPack": 30,
          "isDefault": false,
          "position": 2
        }
      ]
    },
    "features": [
      "Sildenafilo 150 mg",
      "Comprimidos",
      "Centurion Laboratories"
    ]
  },
  {
    "id": "P3",
    "slug": "cenforce-200-mg",
    "name": "Cenforce 200 mg",
    "description": "Cenforce 200 mg contiene sildenafilo 200 mg por comprimido, fabricado por Centurion Laboratories. Es la concentración más alta de sildenafilo disponible en la gama Cenforce.",
    "shortDescription": "Cenforce 200 mg contiene sildenafilo 200 mg por comprimido, fabricado por Centurion Laboratories. Es la concentración más alta de sildenafilo disponible en la gama Cenforce.",
    "longDescription": "<h2>¿Qué es Cenforce 200 mg?</h2><p>Cenforce 200 mg es una presentación que contiene Sildenafilo 200 mg y se comercializa en formato de comprimidos. La información de esta ficha es de carácter informativo y no sustituye la valoración de un profesional sanitario.</p><p>El fabricante indicado en el catálogo es Centurion Laboratories. Antes de utilizar cualquier producto, comprueba la composición, las advertencias y las condiciones de dispensación aplicables.</p><h2>Información de seguridad</h2><p>No utilices este producto si tienes alergia a alguno de sus componentes. Consulta con un médico o farmacéutico si estás embarazada, en periodo de lactancia, tomas otros medicamentos o tienes alguna condición de salud.</p><h2>Uso responsable</h2><p>Los medicamentos sujetos a prescripción no deben adquirirse por internet sin la intervención de un profesional sanitario. Meravia Farma mantiene este catálogo con finalidad informativa y no habilita la venta de productos sujetos a prescripción.</p>",
    "price": 44.95,
    "currency": "EUR",
    "category": "Viagra Genérico",
    "categorySlug": "viagra-generico",
    "sku": "CEN-200",
    "ingredients": "Sildenafilo 200 mg",
    "concentration": "200 mg",
    "format": "Comprimidos",
    "manufacturer": "Centurion Laboratories",
    "image": "/images/products/cenforce-200-mg.webp",
    "imageAlt": "Cenforce 200 mg",
    "attributes": [
      [
        "Producto",
        "Cenforce 200 mg"
      ],
      [
        "Principio activo",
        "Sildenafilo"
      ],
      [
        "Concentración",
        "200 mg"
      ],
      [
        "Fabricante",
        "Centurion Laboratories"
      ],
      [
        "Formato",
        "Comprimidos"
      ],
      [
        "Presentaciones",
        "10 uds · 20 uds · 30 uds"
      ]
    ],
    "related": [
      "cenforce-100-mg",
      "cenforce-150-mg",
      "cenforce-d"
    ],
    "seoTitle": "Cenforce 200 mg: información, composición y presentaciones | Meravia Farma",
    "seoDescription": "Cenforce 200 mg con sildenafilo 200 mg. Consulta formatos, composición, fabricante y disponibilidad informativa.",
    "canonicalPath": "/parafarmacia/viagra-generico/cenforce-200-mg",
    "status": "ACTIVE",
    "visibility": "PUBLIC",
    "featured": false,
    "badge": "Oferta",
    "saleEnabled": true,
    "prescriptionRequired": false,
    "availability": "disponible",
    "published": true,
    "commerce": {
      "classification": "medicamento_regulado",
      "reviewedAt": "2026-11-28",
      "reviewReference": "SALUDONNET-REGULATED-CATALOG-REVIEW-2026",
      "variants": [
        {
          "id": "CEN-200-10",
          "sku": "CEN-200-10",
          "label": "10 Unidades",
          "priceCents": 4495,
          "compareAtPriceCents": 6400,
          "available": true,
          "stock": 60,
          "unitsPerPack": 10,
          "isDefault": false,
          "position": 0
        },
        {
          "id": "CEN-200-20",
          "sku": "CEN-200-20",
          "label": "20 Unidades",
          "priceCents": 5995,
          "compareAtPriceCents": 7995,
          "available": true,
          "stock": 48,
          "unitsPerPack": 20,
          "isDefault": true,
          "position": 1
        },
        {
          "id": "CEN-200-30",
          "sku": "CEN-200-30",
          "label": "30 Unidades",
          "priceCents": 8995,
          "compareAtPriceCents": 11995,
          "available": true,
          "stock": 30,
          "unitsPerPack": 30,
          "isDefault": false,
          "position": 2
        }
      ]
    },
    "features": [
      "Sildenafilo 200 mg",
      "Comprimidos",
      "Centurion Laboratories"
    ]
  },
  {
    "id": "P4",
    "slug": "cenforce-d",
    "name": "Cenforce D",
    "description": "Cenforce D es una presentación combinada en comprimidos con sildenafilo 100 mg y dapoxetina 60 mg por unidad, fabricado por Centurion Laboratories.",
    "shortDescription": "Cenforce D es una presentación combinada en comprimidos con sildenafilo 100 mg y dapoxetina 60 mg por unidad, fabricado por Centurion Laboratories.",
    "longDescription": "<h2>¿Qué es Cenforce D?</h2><p>Cenforce D es una presentación que contiene Sildenafilo 100 mg + Dapoxetina 60 mg y se comercializa en formato de comprimidos. La información de esta ficha es de carácter informativo y no sustituye la valoración de un profesional sanitario.</p><p>El fabricante indicado en el catálogo es Centurion Laboratories. Antes de utilizar cualquier producto, comprueba la composición, las advertencias y las condiciones de dispensación aplicables.</p><h2>Información de seguridad</h2><p>No utilices este producto si tienes alergia a alguno de sus componentes. Consulta con un médico o farmacéutico si estás embarazada, en periodo de lactancia, tomas otros medicamentos o tienes alguna condición de salud.</p><h2>Uso responsable</h2><p>Los medicamentos sujetos a prescripción no deben adquirirse por internet sin la intervención de un profesional sanitario. Meravia Farma mantiene este catálogo con finalidad informativa y no habilita la venta de productos sujetos a prescripción.</p>",
    "price": 44.95,
    "currency": "EUR",
    "category": "Viagra Genérico",
    "categorySlug": "viagra-generico",
    "secondaryCategory": "DAPOXETINA",
    "secondaryCategorySlug": "dapoxetina",
    "sku": "CEN-D",
    "ingredients": "Sildenafilo 100 mg + Dapoxetina 60 mg",
    "concentration": "100 mg + 60 mg",
    "format": "Comprimidos",
    "manufacturer": "Centurion Laboratories",
    "image": "/images/products/cenforce-d.webp",
    "imageAlt": "Cenforce D",
    "attributes": [
      [
        "Producto",
        "Cenforce D"
      ],
      [
        "Principio activo",
        "Sildenafilo + Dapoxetina"
      ],
      [
        "Concentración",
        "100 mg + 60 mg"
      ],
      [
        "Fabricante",
        "Centurion Laboratories"
      ],
      [
        "Formato",
        "Comprimidos"
      ],
      [
        "Presentaciones",
        "10 uds · 20 uds · 30 uds"
      ]
    ],
    "related": [
      "cenforce-100-mg",
      "super-kamagra",
      "cenforce-150-mg"
    ],
    "seoTitle": "Cenforce D: información, composición y presentaciones | Meravia Farma",
    "seoDescription": "Cenforce D combina sildenafilo 100 mg y dapoxetina 60 mg. Consulta composición, formatos y disponibilidad informativa.",
    "canonicalPath": "/parafarmacia/viagra-generico/cenforce-d",
    "status": "ACTIVE",
    "visibility": "PUBLIC",
    "featured": false,
    "badge": "Oferta",
    "saleEnabled": true,
    "prescriptionRequired": false,
    "availability": "disponible",
    "published": true,
    "commerce": {
      "classification": "medicamento_regulado",
      "reviewedAt": "2026-11-28",
      "reviewReference": "SALUDONNET-REGULATED-CATALOG-REVIEW-2026",
      "variants": [
        {
          "id": "CEN-D-10",
          "sku": "CEN-D-10",
          "label": "10 Unidades",
          "priceCents": 4495,
          "compareAtPriceCents": 6400,
          "available": true,
          "stock": 60,
          "unitsPerPack": 10,
          "isDefault": false,
          "position": 0
        },
        {
          "id": "CEN-D-20",
          "sku": "CEN-D-20",
          "label": "20 Unidades",
          "priceCents": 5995,
          "compareAtPriceCents": 7995,
          "available": true,
          "stock": 48,
          "unitsPerPack": 20,
          "isDefault": true,
          "position": 1
        },
        {
          "id": "CEN-D-30",
          "sku": "CEN-D-30",
          "label": "30 Unidades",
          "priceCents": 8995,
          "compareAtPriceCents": 11995,
          "available": true,
          "stock": 30,
          "unitsPerPack": 30,
          "isDefault": false,
          "position": 2
        }
      ]
    },
    "features": [
      "Sildenafilo 100 mg + Dapoxetina 60 mg",
      "Comprimidos",
      "Centurion Laboratories"
    ]
  },
  {
    "id": "P5",
    "slug": "vidalista-20-mg",
    "name": "Vidalista 20 mg",
    "description": "Vidalista 20 mg contiene tadalafilo 20 mg por comprimido. Es la concentración de referencia de la gama Vidalista, fabricada por Centurion Laboratories, disponible en packs de 10, 20 y 30 unidades.",
    "shortDescription": "Vidalista 20 mg contiene tadalafilo 20 mg por comprimido. Es la concentración de referencia de la gama Vidalista, fabricada por Centurion Laboratories, disponible en packs de 10, 20 y 30 unidades.",
    "longDescription": "<h2>¿Qué es Vidalista 20 mg?</h2><p>Vidalista 20 mg es una presentación que contiene Tadalafilo 20 mg y se comercializa en formato de comprimidos. La información de esta ficha es de carácter informativo y no sustituye la valoración de un profesional sanitario.</p><p>El fabricante indicado en el catálogo es Centurion Laboratories. Antes de utilizar cualquier producto, comprueba la composición, las advertencias y las condiciones de dispensación aplicables.</p><h2>Información de seguridad</h2><p>No utilices este producto si tienes alergia a alguno de sus componentes. Consulta con un médico o farmacéutico si estás embarazada, en periodo de lactancia, tomas otros medicamentos o tienes alguna condición de salud.</p><h2>Uso responsable</h2><p>Los medicamentos sujetos a prescripción no deben adquirirse por internet sin la intervención de un profesional sanitario. Meravia Farma mantiene este catálogo con finalidad informativa y no habilita la venta de productos sujetos a prescripción.</p>",
    "price": 44.95,
    "currency": "EUR",
    "category": "Cialis Genérico",
    "categorySlug": "cialis-generico",
    "sku": "VID-20",
    "ingredients": "Tadalafilo 20 mg",
    "concentration": "20 mg",
    "format": "Comprimidos",
    "manufacturer": "Centurion Laboratories",
    "image": "/images/products/vidalista-20-mg.webp",
    "imageAlt": "Vidalista 20 mg",
    "attributes": [
      [
        "Producto",
        "Vidalista 20 mg"
      ],
      [
        "Principio activo",
        "Tadalafilo"
      ],
      [
        "Concentración",
        "20 mg"
      ],
      [
        "Fabricante",
        "Centurion Laboratories"
      ],
      [
        "Formato",
        "Comprimidos"
      ],
      [
        "Presentaciones",
        "10 uds · 20 uds · 30 + 10 GRATIS"
      ]
    ],
    "related": [
      "vidalista-40-mg",
      "vidalista-60-mg",
      "vidalista-80-mg"
    ],
    "seoTitle": "Vidalista 20 mg: información, composición y presentaciones | Meravia Farma",
    "seoDescription": "Vidalista 20 mg con tadalafilo 20 mg. Consulta formatos, composición, fabricante y disponibilidad informativa.",
    "canonicalPath": "/parafarmacia/cialis-generico/vidalista-20-mg",
    "status": "ACTIVE",
    "visibility": "PUBLIC",
    "featured": true,
    "badge": "Oferta",
    "saleEnabled": true,
    "prescriptionRequired": false,
    "availability": "disponible",
    "published": true,
    "commerce": {
      "classification": "medicamento_regulado",
      "reviewedAt": "2026-11-28",
      "reviewReference": "SALUDONNET-REGULATED-CATALOG-REVIEW-2026",
      "variants": [
        {
          "id": "VID-20-10",
          "sku": "VID-20-10",
          "label": "10 Unidades",
          "priceCents": 4495,
          "compareAtPriceCents": 6400,
          "available": true,
          "stock": 60,
          "unitsPerPack": 10,
          "isDefault": false,
          "position": 0
        },
        {
          "id": "VID-20-20",
          "sku": "VID-20-20",
          "label": "20 Unidades",
          "priceCents": 5995,
          "compareAtPriceCents": 7995,
          "available": true,
          "stock": 48,
          "unitsPerPack": 20,
          "isDefault": true,
          "position": 1
        },
        {
          "id": "VID-20-30",
          "sku": "VID-20-30",
          "label": "30 Unidades",
          "priceCents": 8995,
          "compareAtPriceCents": 11995,
          "available": true,
          "stock": 30,
          "unitsPerPack": 30,
          "isDefault": false,
          "position": 2
        }
      ]
    },
    "features": [
      "Tadalafilo 20 mg",
      "Comprimidos",
      "Centurion Laboratories"
    ]
  },
  {
    "id": "P6",
    "slug": "vidalista-40-mg",
    "name": "Vidalista 40 mg",
    "description": "Vidalista 40 mg contiene tadalafilo 40 mg por comprimido, fabricado por Centurion Laboratories. Concentración intermedia de la gama Vidalista, disponible en packs de 10, 20 y 30 unidades.",
    "shortDescription": "Vidalista 40 mg contiene tadalafilo 40 mg por comprimido, fabricado por Centurion Laboratories. Concentración intermedia de la gama Vidalista, disponible en packs de 10, 20 y 30 unidades.",
    "longDescription": "<h2>¿Qué es Vidalista 40 mg?</h2><p>Vidalista 40 mg es una presentación que contiene Tadalafilo 40 mg y se comercializa en formato de comprimidos. La información de esta ficha es de carácter informativo y no sustituye la valoración de un profesional sanitario.</p><p>El fabricante indicado en el catálogo es Centurion Laboratories. Antes de utilizar cualquier producto, comprueba la composición, las advertencias y las condiciones de dispensación aplicables.</p><h2>Información de seguridad</h2><p>No utilices este producto si tienes alergia a alguno de sus componentes. Consulta con un médico o farmacéutico si estás embarazada, en periodo de lactancia, tomas otros medicamentos o tienes alguna condición de salud.</p><h2>Uso responsable</h2><p>Los medicamentos sujetos a prescripción no deben adquirirse por internet sin la intervención de un profesional sanitario. Meravia Farma mantiene este catálogo con finalidad informativa y no habilita la venta de productos sujetos a prescripción.</p>",
    "price": 44.95,
    "currency": "EUR",
    "category": "Cialis Genérico",
    "categorySlug": "cialis-generico",
    "sku": "VID-40",
    "ingredients": "Tadalafilo 40 mg",
    "concentration": "40 mg",
    "format": "Comprimidos",
    "manufacturer": "Centurion Laboratories",
    "image": "/images/products/vidalista-40-mg.webp",
    "imageAlt": "Vidalista 40 mg",
    "attributes": [
      [
        "Producto",
        "Vidalista 40 mg"
      ],
      [
        "Principio activo",
        "Tadalafilo"
      ],
      [
        "Concentración",
        "40 mg"
      ],
      [
        "Fabricante",
        "Centurion Laboratories"
      ],
      [
        "Formato",
        "Comprimidos"
      ],
      [
        "Presentaciones",
        "10 uds · 20 uds · 30 uds"
      ]
    ],
    "related": [
      "vidalista-20-mg",
      "vidalista-60-mg",
      "vidalista-80-mg"
    ],
    "seoTitle": "Vidalista 40 mg: información, composición y presentaciones | Meravia Farma",
    "seoDescription": "Vidalista 40 mg con tadalafilo 40 mg. Consulta formatos, composición, fabricante y disponibilidad informativa.",
    "canonicalPath": "/parafarmacia/cialis-generico/vidalista-40-mg",
    "status": "ACTIVE",
    "visibility": "PUBLIC",
    "featured": false,
    "badge": "Oferta",
    "saleEnabled": true,
    "prescriptionRequired": false,
    "availability": "disponible",
    "published": true,
    "commerce": {
      "classification": "medicamento_regulado",
      "reviewedAt": "2026-11-28",
      "reviewReference": "SALUDONNET-REGULATED-CATALOG-REVIEW-2026",
      "variants": [
        {
          "id": "VID-40-10",
          "sku": "VID-40-10",
          "label": "10 Unidades",
          "priceCents": 4495,
          "compareAtPriceCents": 6400,
          "available": true,
          "stock": 60,
          "unitsPerPack": 10,
          "isDefault": false,
          "position": 0
        },
        {
          "id": "VID-40-20",
          "sku": "VID-40-20",
          "label": "20 Unidades",
          "priceCents": 5995,
          "compareAtPriceCents": 7995,
          "available": true,
          "stock": 48,
          "unitsPerPack": 20,
          "isDefault": true,
          "position": 1
        },
        {
          "id": "VID-40-30",
          "sku": "VID-40-30",
          "label": "30 Unidades",
          "priceCents": 8995,
          "compareAtPriceCents": 11995,
          "available": true,
          "stock": 30,
          "unitsPerPack": 30,
          "isDefault": false,
          "position": 2
        }
      ]
    },
    "features": [
      "Tadalafilo 40 mg",
      "Comprimidos",
      "Centurion Laboratories"
    ]
  },
  {
    "id": "P7",
    "slug": "vidalista-60-mg",
    "name": "Vidalista 60 mg",
    "description": "Vidalista 60 mg contiene tadalafilo 60 mg por comprimido, fabricado por Centurion Laboratories. Concentración avanzada de la gama Vidalista, disponible en packs de 10, 20 y 30 unidades.",
    "shortDescription": "Vidalista 60 mg contiene tadalafilo 60 mg por comprimido, fabricado por Centurion Laboratories. Concentración avanzada de la gama Vidalista, disponible en packs de 10, 20 y 30 unidades.",
    "longDescription": "<h2>¿Qué es Vidalista 60 mg?</h2><p>Vidalista 60 mg es una presentación que contiene Tadalafilo 60 mg y se comercializa en formato de comprimidos. La información de esta ficha es de carácter informativo y no sustituye la valoración de un profesional sanitario.</p><p>El fabricante indicado en el catálogo es Centurion Laboratories. Antes de utilizar cualquier producto, comprueba la composición, las advertencias y las condiciones de dispensación aplicables.</p><h2>Información de seguridad</h2><p>No utilices este producto si tienes alergia a alguno de sus componentes. Consulta con un médico o farmacéutico si estás embarazada, en periodo de lactancia, tomas otros medicamentos o tienes alguna condición de salud.</p><h2>Uso responsable</h2><p>Los medicamentos sujetos a prescripción no deben adquirirse por internet sin la intervención de un profesional sanitario. Meravia Farma mantiene este catálogo con finalidad informativa y no habilita la venta de productos sujetos a prescripción.</p>",
    "price": 44.95,
    "currency": "EUR",
    "category": "Cialis Genérico",
    "categorySlug": "cialis-generico",
    "sku": "VID-60",
    "ingredients": "Tadalafilo 60 mg",
    "concentration": "60 mg",
    "format": "Comprimidos",
    "manufacturer": "Centurion Laboratories",
    "image": "/images/products/vidalista-60-mg.webp",
    "imageAlt": "Vidalista 60 mg",
    "attributes": [
      [
        "Producto",
        "Vidalista 60 mg"
      ],
      [
        "Principio activo",
        "Tadalafilo"
      ],
      [
        "Concentración",
        "60 mg"
      ],
      [
        "Fabricante",
        "Centurion Laboratories"
      ],
      [
        "Formato",
        "Comprimidos"
      ],
      [
        "Presentaciones",
        "10 uds · 20 uds · 30 uds"
      ]
    ],
    "related": [
      "vidalista-20-mg",
      "vidalista-40-mg",
      "vidalista-80-mg"
    ],
    "seoTitle": "Vidalista 60 mg: información, composición y presentaciones | Meravia Farma",
    "seoDescription": "Vidalista 60 mg con tadalafilo 60 mg. Consulta formatos, composición, fabricante y disponibilidad informativa.",
    "canonicalPath": "/parafarmacia/cialis-generico/vidalista-60-mg",
    "status": "ACTIVE",
    "visibility": "PUBLIC",
    "featured": false,
    "badge": "Oferta",
    "saleEnabled": true,
    "prescriptionRequired": false,
    "availability": "disponible",
    "published": true,
    "commerce": {
      "classification": "medicamento_regulado",
      "reviewedAt": "2026-11-28",
      "reviewReference": "SALUDONNET-REGULATED-CATALOG-REVIEW-2026",
      "variants": [
        {
          "id": "VID-60-10",
          "sku": "VID-60-10",
          "label": "10 Unidades",
          "priceCents": 4495,
          "compareAtPriceCents": 6400,
          "available": true,
          "stock": 60,
          "unitsPerPack": 10,
          "isDefault": false,
          "position": 0
        },
        {
          "id": "VID-60-20",
          "sku": "VID-60-20",
          "label": "20 Unidades",
          "priceCents": 5995,
          "compareAtPriceCents": 7995,
          "available": true,
          "stock": 48,
          "unitsPerPack": 20,
          "isDefault": true,
          "position": 1
        },
        {
          "id": "VID-60-30",
          "sku": "VID-60-30",
          "label": "30 Unidades",
          "priceCents": 8995,
          "compareAtPriceCents": 11995,
          "available": true,
          "stock": 30,
          "unitsPerPack": 30,
          "isDefault": false,
          "position": 2
        }
      ]
    },
    "features": [
      "Tadalafilo 60 mg",
      "Comprimidos",
      "Centurion Laboratories"
    ]
  },
  {
    "id": "P8",
    "slug": "vidalista-80-mg",
    "name": "Vidalista 80 mg",
    "description": "Vidalista 80 mg contiene tadalafilo 80 mg por comprimido, fabricado por Centurion Laboratories. Es la concentración más alta disponible en la gama Vidalista.",
    "shortDescription": "Vidalista 80 mg contiene tadalafilo 80 mg por comprimido, fabricado por Centurion Laboratories. Es la concentración más alta disponible en la gama Vidalista.",
    "longDescription": "<h2>¿Qué es Vidalista 80 mg?</h2><p>Vidalista 80 mg es una presentación que contiene Tadalafilo 80 mg y se comercializa en formato de comprimidos. La información de esta ficha es de carácter informativo y no sustituye la valoración de un profesional sanitario.</p><p>El fabricante indicado en el catálogo es Centurion Laboratories. Antes de utilizar cualquier producto, comprueba la composición, las advertencias y las condiciones de dispensación aplicables.</p><h2>Información de seguridad</h2><p>No utilices este producto si tienes alergia a alguno de sus componentes. Consulta con un médico o farmacéutico si estás embarazada, en periodo de lactancia, tomas otros medicamentos o tienes alguna condición de salud.</p><h2>Uso responsable</h2><p>Los medicamentos sujetos a prescripción no deben adquirirse por internet sin la intervención de un profesional sanitario. Meravia Farma mantiene este catálogo con finalidad informativa y no habilita la venta de productos sujetos a prescripción.</p>",
    "price": 44.95,
    "currency": "EUR",
    "category": "Cialis Genérico",
    "categorySlug": "cialis-generico",
    "sku": "VID-80",
    "ingredients": "Tadalafilo 80 mg",
    "concentration": "80 mg",
    "format": "Comprimidos",
    "manufacturer": "Centurion Laboratories",
    "image": "/images/products/vidalista-80-mg.webp",
    "imageAlt": "Vidalista 80 mg",
    "attributes": [
      [
        "Producto",
        "Vidalista 80 mg"
      ],
      [
        "Principio activo",
        "Tadalafilo"
      ],
      [
        "Concentración",
        "80 mg"
      ],
      [
        "Fabricante",
        "Centurion Laboratories"
      ],
      [
        "Formato",
        "Comprimidos"
      ],
      [
        "Presentaciones",
        "10 uds · 20 uds · 30 uds"
      ]
    ],
    "related": [
      "vidalista-20-mg",
      "vidalista-40-mg",
      "vidalista-60-mg"
    ],
    "seoTitle": "Vidalista 80 mg: información, composición y presentaciones | Meravia Farma",
    "seoDescription": "Vidalista 80 mg con tadalafilo 80 mg. Consulta formatos, composición, fabricante y disponibilidad informativa.",
    "canonicalPath": "/parafarmacia/cialis-generico/vidalista-80-mg",
    "status": "ACTIVE",
    "visibility": "PUBLIC",
    "featured": false,
    "badge": "Oferta",
    "saleEnabled": true,
    "prescriptionRequired": false,
    "availability": "disponible",
    "published": true,
    "commerce": {
      "classification": "medicamento_regulado",
      "reviewedAt": "2026-11-28",
      "reviewReference": "SALUDONNET-REGULATED-CATALOG-REVIEW-2026",
      "variants": [
        {
          "id": "VID-80-10",
          "sku": "VID-80-10",
          "label": "10 Unidades",
          "priceCents": 4495,
          "compareAtPriceCents": 6400,
          "available": true,
          "stock": 60,
          "unitsPerPack": 10,
          "isDefault": false,
          "position": 0
        },
        {
          "id": "VID-80-20",
          "sku": "VID-80-20",
          "label": "20 Unidades",
          "priceCents": 5995,
          "compareAtPriceCents": 7995,
          "available": true,
          "stock": 48,
          "unitsPerPack": 20,
          "isDefault": true,
          "position": 1
        },
        {
          "id": "VID-80-30",
          "sku": "VID-80-30",
          "label": "30 Unidades",
          "priceCents": 8995,
          "compareAtPriceCents": 11995,
          "available": true,
          "stock": 30,
          "unitsPerPack": 30,
          "isDefault": false,
          "position": 2
        }
      ]
    },
    "features": [
      "Tadalafilo 80 mg",
      "Comprimidos",
      "Centurion Laboratories"
    ]
  },
  {
    "id": "P9",
    "slug": "kamagra-oral-jelly",
    "name": "Kamagra Oral Jelly – 7 sobres",
    "description": "Kamagra Oral Jelly es una presentación de sildenafilo 100 mg en formato de gel oral, distribuida en sobres individuales de dosis única. A diferencia de los comprimidos de la misma gama, la presentación es en gel, fabricada por Ajanta Pharma.",
    "shortDescription": "Kamagra Oral Jelly es una presentación de sildenafilo 100 mg en formato de gel oral, distribuida en sobres individuales de dosis única. A diferencia de los comprimidos de la misma gama, la presentación es en gel, fabricada por Ajanta Pharma.",
    "longDescription": "<h2>¿Qué es Kamagra Oral Jelly – 7 sobres?</h2><p>Kamagra Oral Jelly – 7 sobres es una presentación que contiene Sildenafilo 100 mg y se comercializa en formato de 7 sobres de gel oral. La información de esta ficha es de carácter informativo y no sustituye la valoración de un profesional sanitario.</p><p>El fabricante indicado en el catálogo es Ajanta Pharma. Antes de utilizar cualquier producto, comprueba la composición, las advertencias y las condiciones de dispensación aplicables.</p><h2>Información de seguridad</h2><p>No utilices este producto si tienes alergia a alguno de sus componentes. Consulta con un médico o farmacéutico si estás embarazada, en periodo de lactancia, tomas otros medicamentos o tienes alguna condición de salud.</p><h2>Uso responsable</h2><p>Los medicamentos sujetos a prescripción no deben adquirirse por internet sin la intervención de un profesional sanitario. Meravia Farma mantiene este catálogo con finalidad informativa y no habilita la venta de productos sujetos a prescripción.</p>",
    "price": 62.95,
    "currency": "EUR",
    "category": "KAMAGRA",
    "categorySlug": "kamagra",
    "sku": "KAM-OJ",
    "ingredients": "Sildenafilo 100 mg",
    "concentration": "100 mg",
    "format": "7 sobres de gel oral",
    "manufacturer": "Ajanta Pharma",
    "image": "/images/products/kamagra-oral-jelly.webp",
    "imageAlt": "Kamagra Oral Jelly – 7 sobres",
    "attributes": [
      [
        "Producto",
        "Kamagra Oral Jelly"
      ],
      [
        "Principio activo",
        "Sildenafilo"
      ],
      [
        "Concentración",
        "100 mg"
      ],
      [
        "Fabricante",
        "Ajanta Pharma"
      ],
      [
        "Formato",
        "Gel oral"
      ],
      [
        "Presentaciones",
        "7 · 14 · 21 + 7 sobres"
      ]
    ],
    "related": [
      "super-kamagra",
      "cenforce-100-mg",
      "cenforce-150-mg"
    ],
    "seoTitle": "Kamagra Oral Jelly: información y presentaciones | Meravia Farma",
    "seoDescription": "Kamagra Oral Jelly con sildenafilo 100 mg en sobres de gel oral. Consulta composición, formatos y disponibilidad informativa.",
    "canonicalPath": "/parafarmacia/kamagra/kamagra-oral-jelly",
    "status": "ACTIVE",
    "visibility": "PUBLIC",
    "featured": true,
    "badge": "Oferta",
    "saleEnabled": true,
    "prescriptionRequired": false,
    "availability": "disponible",
    "published": true,
    "commerce": {
      "classification": "medicamento_regulado",
      "reviewedAt": "2026-11-28",
      "reviewReference": "SALUDONNET-REGULATED-CATALOG-REVIEW-2026",
      "variants": [
        {
          "id": "KAM-OJ-7",
          "sku": "KAM-OJ-7",
          "label": "7 sobres",
          "priceCents": 6295,
          "compareAtPriceCents": 6995,
          "available": true,
          "stock": 40,
          "unitsPerPack": 7,
          "isDefault": true,
          "position": 0
        },
        {
          "id": "KAM-OJ-14",
          "sku": "KAM-OJ-14",
          "label": "14 sobres",
          "priceCents": 11995,
          "compareAtPriceCents": 12895,
          "available": true,
          "stock": 25,
          "unitsPerPack": 14,
          "isDefault": false,
          "position": 1
        },
        {
          "id": "KAM-OJ-28",
          "sku": "KAM-OJ-28",
          "label": "21 + 7 sobres",
          "priceCents": 16995,
          "compareAtPriceCents": 18095,
          "available": true,
          "stock": 18,
          "unitsPerPack": 28,
          "isDefault": false,
          "position": 2
        }
      ]
    },
    "features": [
      "Sildenafilo 100 mg",
      "7 sobres de gel oral",
      "Ajanta Pharma"
    ]
  },
  {
    "id": "P10",
    "slug": "super-kamagra",
    "name": "Super Kamagra",
    "description": "Super Kamagra es una presentación combinada de sildenafilo y dapoxetina en comprimidos, fabricada por Ajanta Pharma.",
    "shortDescription": "Super Kamagra es una presentación combinada de sildenafilo y dapoxetina en comprimidos, fabricada por Ajanta Pharma.",
    "longDescription": "<h2>¿Qué es Super Kamagra?</h2><p>Super Kamagra es una presentación que contiene Sildenafilo + Dapoxetina y se comercializa en formato de comprimidos. La información de esta ficha es de carácter informativo y no sustituye la valoración de un profesional sanitario.</p><p>El fabricante indicado en el catálogo es Ajanta Pharma. Antes de utilizar cualquier producto, comprueba la composición, las advertencias y las condiciones de dispensación aplicables.</p><h2>Información de seguridad</h2><p>No utilices este producto si tienes alergia a alguno de sus componentes. Consulta con un médico o farmacéutico si estás embarazada, en periodo de lactancia, tomas otros medicamentos o tienes alguna condición de salud.</p><h2>Uso responsable</h2><p>Los medicamentos sujetos a prescripción no deben adquirirse por internet sin la intervención de un profesional sanitario. Meravia Farma mantiene este catálogo con finalidad informativa y no habilita la venta de productos sujetos a prescripción.</p>",
    "price": 29.95,
    "currency": "EUR",
    "category": "KAMAGRA",
    "categorySlug": "kamagra",
    "secondaryCategory": "DAPOXETINA",
    "secondaryCategorySlug": "dapoxetina",
    "sku": "SUP-KAM",
    "ingredients": "Sildenafilo + Dapoxetina",
    "concentration": "100 mg + 60 mg",
    "format": "Comprimidos",
    "manufacturer": "Ajanta Pharma",
    "image": "/images/products/super-kamagra.webp",
    "imageAlt": "Super Kamagra",
    "attributes": [
      [
        "Producto",
        "Super Kamagra"
      ],
      [
        "Principio activo",
        "Sildenafilo + Dapoxetina"
      ],
      [
        "Concentración",
        "100 mg + 60 mg"
      ],
      [
        "Fabricante",
        "Ajanta Pharma"
      ],
      [
        "Formato",
        "Comprimidos"
      ],
      [
        "Presentaciones",
        "4 · 8 · 12 uds"
      ]
    ],
    "related": [
      "kamagra-oral-jelly",
      "cenforce-d",
      "cenforce-100-mg"
    ],
    "seoTitle": "Super Kamagra: información y presentaciones | Meravia Farma",
    "seoDescription": "Super Kamagra combina sildenafilo y dapoxetina. Consulta composición, formatos y disponibilidad informativa.",
    "canonicalPath": "/parafarmacia/kamagra/super-kamagra",
    "status": "ACTIVE",
    "visibility": "PUBLIC",
    "featured": false,
    "badge": "Oferta",
    "saleEnabled": true,
    "prescriptionRequired": false,
    "availability": "disponible",
    "published": true,
    "commerce": {
      "classification": "medicamento_regulado",
      "reviewedAt": "2026-11-28",
      "reviewReference": "SALUDONNET-REGULATED-CATALOG-REVIEW-2026",
      "variants": [
        {
          "id": "SUP-KAM-4",
          "sku": "SUP-KAM-4",
          "label": "4 Unidades",
          "priceCents": 2995,
          "compareAtPriceCents": 6500,
          "available": true,
          "stock": 55,
          "unitsPerPack": 4,
          "isDefault": false,
          "position": 0
        },
        {
          "id": "SUP-KAM-8",
          "sku": "SUP-KAM-8",
          "label": "8 Unidades",
          "priceCents": 4495,
          "compareAtPriceCents": 6995,
          "available": true,
          "stock": 40,
          "unitsPerPack": 8,
          "isDefault": true,
          "position": 1
        },
        {
          "id": "SUP-KAM-12",
          "sku": "SUP-KAM-12",
          "label": "12 Unidades",
          "priceCents": 5995,
          "compareAtPriceCents": 9995,
          "available": true,
          "stock": 22,
          "unitsPerPack": 12,
          "isDefault": false,
          "position": 2
        }
      ]
    },
    "features": [
      "Sildenafilo + Dapoxetina",
      "Comprimidos",
      "Ajanta Pharma"
    ]
  },
  {
    "id": "P11",
    "slug": "vitamina-c",
    "name": "Vitamina C 1000 mg",
    "description": "Producto de parafarmacia de libre acceso. Complemento alimenticio de vitamina C en comprimidos, con 60 unidades.",
    "shortDescription": "Producto de parafarmacia de libre acceso. Complemento alimenticio de vitamina C en comprimidos, con 60 unidades.",
    "longDescription": "<h2>¿Qué es Vitamina C 1000 mg?</h2><p>Vitamina C 1000 mg es una presentación que contiene Ácido ascórbico (vitamina C) y se comercializa en formato de 60 comprimidos. La información de esta ficha es de carácter informativo y no sustituye la valoración de un profesional sanitario.</p><p>El fabricante indicado en el catálogo es Meravia Farma Demo. Antes de utilizar cualquier producto, comprueba la composición, las advertencias y las condiciones de dispensación aplicables.</p><h2>Información de seguridad</h2><p>No utilices este producto si tienes alergia a alguno de sus componentes. Consulta con un médico o farmacéutico si estás embarazada, en periodo de lactancia, tomas otros medicamentos o tienes alguna condición de salud.</p><h2>Uso responsable</h2><p>Los medicamentos sujetos a prescripción no deben adquirirse por internet sin la intervención de un profesional sanitario. Meravia Farma mantiene este catálogo con finalidad informativa y no habilita la venta de productos sujetos a prescripción.</p>",
    "price": 9.95,
    "currency": "EUR",
    "category": "Bienestar",
    "categorySlug": "bienestar",
    "sku": "BIEN-VITC",
    "ingredients": "Ácido ascórbico (vitamina C)",
    "concentration": "1000 mg",
    "format": "60 comprimidos",
    "manufacturer": "Meravia Farma Demo",
    "image": "/images/products/vitamina-c.svg",
    "imageAlt": "Vitamina C 1000 mg",
    "attributes": [
      [
        "Producto",
        "Vitamina C 1000 mg"
      ],
      [
        "Formato",
        "60 comprimidos"
      ],
      [
        "Uso",
        "Complemento alimenticio"
      ],
      [
        "Aviso",
        "No es un medicamento"
      ]
    ],
    "related": [
      "omega-3",
      "magnesio"
    ],
    "seoTitle": "Vitamina C 1000 mg | Meravia Farma",
    "seoDescription": "Complemento alimenticio de vitamina C en comprimidos. Producto de parafarmacia de libre acceso.",
    "canonicalPath": "/parafarmacia/bienestar/vitamina-c",
    "status": "ACTIVE",
    "visibility": "PUBLIC",
    "featured": false,
    "saleEnabled": true,
    "prescriptionRequired": false,
    "availability": "disponible",
    "published": true,
    "commerce": {
      "classification": "complemento_alimenticio",
      "reviewedAt": "2026-11-28",
      "reviewReference": "SALUDONNET-REGULATED-CATALOG-REVIEW-2026",
      "variants": [
        {
          "id": "BIEN-VITC-60",
          "sku": "BIEN-VITC-60",
          "label": "60 comprimidos",
          "priceCents": 995,
          "compareAtPriceCents": 1295,
          "available": true,
          "stock": 100,
          "unitsPerPack": 60,
          "isDefault": true,
          "position": 0
        },
        {
          "id": "BIEN-VITC-120",
          "sku": "BIEN-VITC-120",
          "label": "120 comprimidos",
          "priceCents": 1695,
          "compareAtPriceCents": 2195,
          "available": true,
          "stock": 60,
          "unitsPerPack": 120,
          "isDefault": false,
          "position": 1
        }
      ]
    },
    "features": [
      "Ácido ascórbico (vitamina C)",
      "60 comprimidos",
      "Meravia Farma Demo"
    ]
  },
  {
    "id": "P12",
    "slug": "omega-3",
    "name": "Omega 3 1000 mg",
    "description": "Producto de parafarmacia de libre acceso. Complemento alimenticio con EPA y DHA en cápsulas blandas, 60 unidades.",
    "shortDescription": "Producto de parafarmacia de libre acceso. Complemento alimenticio con EPA y DHA en cápsulas blandas, 60 unidades.",
    "longDescription": "<h2>¿Qué es Omega 3 1000 mg?</h2><p>Omega 3 1000 mg es una presentación que contiene Aceite de pescado (EPA + DHA) y se comercializa en formato de 60 cápsulas. La información de esta ficha es de carácter informativo y no sustituye la valoración de un profesional sanitario.</p><p>El fabricante indicado en el catálogo es Meravia Farma Demo. Antes de utilizar cualquier producto, comprueba la composición, las advertencias y las condiciones de dispensación aplicables.</p><h2>Información de seguridad</h2><p>No utilices este producto si tienes alergia a alguno de sus componentes. Consulta con un médico o farmacéutico si estás embarazada, en periodo de lactancia, tomas otros medicamentos o tienes alguna condición de salud.</p><h2>Uso responsable</h2><p>Los medicamentos sujetos a prescripción no deben adquirirse por internet sin la intervención de un profesional sanitario. Meravia Farma mantiene este catálogo con finalidad informativa y no habilita la venta de productos sujetos a prescripción.</p>",
    "price": 14.95,
    "currency": "EUR",
    "category": "Bienestar",
    "categorySlug": "bienestar",
    "sku": "BIEN-OMEGA",
    "ingredients": "Aceite de pescado (EPA + DHA)",
    "concentration": "1000 mg",
    "format": "60 cápsulas",
    "manufacturer": "Meravia Farma Demo",
    "image": "/images/products/omega-3.svg",
    "imageAlt": "Omega 3 1000 mg",
    "attributes": [
      [
        "Producto",
        "Omega 3 1000 mg"
      ],
      [
        "Formato",
        "60 cápsulas"
      ],
      [
        "Uso",
        "Complemento alimenticio"
      ],
      [
        "Aviso",
        "No es un medicamento"
      ]
    ],
    "related": [
      "vitamina-c",
      "magnesio"
    ],
    "seoTitle": "Omega 3 1000 mg | Meravia Farma",
    "seoDescription": "Complemento alimenticio con EPA y DHA. Producto de parafarmacia de libre acceso.",
    "canonicalPath": "/parafarmacia/bienestar/omega-3",
    "status": "ACTIVE",
    "visibility": "PUBLIC",
    "featured": false,
    "saleEnabled": true,
    "prescriptionRequired": false,
    "availability": "disponible",
    "published": true,
    "commerce": {
      "classification": "complemento_alimenticio",
      "reviewedAt": "2026-11-28",
      "reviewReference": "SALUDONNET-REGULATED-CATALOG-REVIEW-2026",
      "variants": [
        {
          "id": "BIEN-OMEGA-60",
          "sku": "BIEN-OMEGA-60",
          "label": "60 cápsulas",
          "priceCents": 1495,
          "compareAtPriceCents": 1895,
          "available": true,
          "stock": 80,
          "unitsPerPack": 60,
          "isDefault": true,
          "position": 0
        },
        {
          "id": "BIEN-OMEGA-120",
          "sku": "BIEN-OMEGA-120",
          "label": "120 cápsulas",
          "priceCents": 2495,
          "compareAtPriceCents": 3195,
          "available": true,
          "stock": 45,
          "unitsPerPack": 120,
          "isDefault": false,
          "position": 1
        }
      ]
    },
    "features": [
      "Aceite de pescado (EPA + DHA)",
      "60 cápsulas",
      "Meravia Farma Demo"
    ]
  },
  {
    "id": "P13",
    "slug": "magnesio",
    "name": "Magnesio 375 mg",
    "description": "Producto de parafarmacia de libre acceso. Complemento alimenticio de citrato de magnesio en comprimidos, 90 unidades.",
    "shortDescription": "Producto de parafarmacia de libre acceso. Complemento alimenticio de citrato de magnesio en comprimidos, 90 unidades.",
    "longDescription": "<h2>¿Qué es Magnesio 375 mg?</h2><p>Magnesio 375 mg es una presentación que contiene Citrato de magnesio y se comercializa en formato de 90 comprimidos. La información de esta ficha es de carácter informativo y no sustituye la valoración de un profesional sanitario.</p><p>El fabricante indicado en el catálogo es Meravia Farma Demo. Antes de utilizar cualquier producto, comprueba la composición, las advertencias y las condiciones de dispensación aplicables.</p><h2>Información de seguridad</h2><p>No utilices este producto si tienes alergia a alguno de sus componentes. Consulta con un médico o farmacéutico si estás embarazada, en periodo de lactancia, tomas otros medicamentos o tienes alguna condición de salud.</p><h2>Uso responsable</h2><p>Los medicamentos sujetos a prescripción no deben adquirirse por internet sin la intervención de un profesional sanitario. Meravia Farma mantiene este catálogo con finalidad informativa y no habilita la venta de productos sujetos a prescripción.</p>",
    "price": 12.95,
    "currency": "EUR",
    "category": "Bienestar",
    "categorySlug": "bienestar",
    "sku": "BIEN-MAG",
    "ingredients": "Citrato de magnesio",
    "concentration": "375 mg",
    "format": "90 comprimidos",
    "manufacturer": "Meravia Farma Demo",
    "image": "/images/products/magnesio.svg",
    "imageAlt": "Magnesio 375 mg",
    "attributes": [
      [
        "Producto",
        "Magnesio 375 mg"
      ],
      [
        "Formato",
        "90 comprimidos"
      ],
      [
        "Uso",
        "Complemento alimenticio"
      ],
      [
        "Aviso",
        "No es un medicamento"
      ]
    ],
    "related": [
      "vitamina-c",
      "omega-3"
    ],
    "seoTitle": "Magnesio 375 mg | Meravia Farma",
    "seoDescription": "Complemento alimenticio de citrato de magnesio. Producto de parafarmacia de libre acceso.",
    "canonicalPath": "/parafarmacia/bienestar/magnesio",
    "status": "ACTIVE",
    "visibility": "PUBLIC",
    "featured": false,
    "saleEnabled": true,
    "prescriptionRequired": false,
    "availability": "disponible",
    "published": true,
    "commerce": {
      "classification": "complemento_alimenticio",
      "reviewedAt": "2026-11-28",
      "reviewReference": "SALUDONNET-REGULATED-CATALOG-REVIEW-2026",
      "variants": [
        {
          "id": "BIEN-MAG-90",
          "sku": "BIEN-MAG-90",
          "label": "90 comprimidos",
          "priceCents": 1295,
          "compareAtPriceCents": 1595,
          "available": true,
          "stock": 90,
          "unitsPerPack": 90,
          "isDefault": true,
          "position": 0
        },
        {
          "id": "BIEN-MAG-180",
          "sku": "BIEN-MAG-180",
          "label": "180 comprimidos",
          "priceCents": 2195,
          "compareAtPriceCents": 2795,
          "available": true,
          "stock": 50,
          "unitsPerPack": 180,
          "isDefault": false,
          "position": 1
        }
      ]
    },
    "features": [
      "Citrato de magnesio",
      "90 comprimidos",
      "Meravia Farma Demo"
    ]
  }
];;

export const publishedProducts = products.filter(permittedCatalogProduct);
export const categories = ['Todos', ...Array.from(new Set(publishedProducts.map(product => product.category)))];
export function productBySlug(slug: string) { return publishedProducts.find(product => product.slug === slug); }
