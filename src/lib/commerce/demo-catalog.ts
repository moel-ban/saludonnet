import { products, type ProductVariant } from '@/data/products';
import type { CheckoutInput } from './validation';

// Development uses demo prices only while real ordering is disabled. Once a
// local environment enables ordering, the browser cart must use the same
// verified variant IDs as the server checkout.
export const localDemoCommerceEnabled =
  process.env.NODE_ENV === 'test'
  || (process.env.NODE_ENV === 'development'
    && process.env.ORDERING_ENABLED !== 'true'
    && process.env.NEXT_PUBLIC_ORDERING_ENABLED !== 'true');
export const DEMO_VARIANT_ID = 'demo-unit';
export const DEMO_PACK_VARIANT_PREFIX = 'demo-pack-';
export const demoPackSizes = [10, 20, 30] as const;

export function demoPackVariantId(units: number) {
  return `${DEMO_PACK_VARIANT_PREFIX}${units}`;
}

export const demoPriceCentsByProductId = {
  P1: 890,
  P2: 1290,
  P3: 1190,
  P4: 990,
  P5: 990,
  P6: 690,
  P7: 490,
  P8: 590,
  P9: 390,
  P10: 290,
  P11: 995,
  P12: 995,
  P13: 995,
} as const;

export function demoPriceCents(productId: string) {
  return demoPriceCentsByProductId[productId as keyof typeof demoPriceCentsByProductId];
}

export function demoVariantDefinitions(productId: string): ProductVariant[] {
  const product = products.find(candidate => candidate.id === productId);
  const realOrderingMode = process.env.ORDERING_ENABLED === 'true'
    || process.env.NEXT_PUBLIC_ORDERING_ENABLED === 'true';
  if (realOrderingMode && product?.commerce?.variants.length) {
    return product.commerce.variants.map(variant => ({ ...variant }));
  }
  const priceCents = demoPriceCents(productId);
  if (priceCents === undefined) return [];
  const stockByUnits = new Map((product?.commerce?.variants ?? []).map(variant => [variant.unitsPerPack ?? 1, variant.stock]));
  const variant = (id: string, label: string, unitsPerPack: number): ProductVariant => ({
    id,
    label,
    priceCents: priceCents * unitsPerPack,
    available: true,
    stock: stockByUnits.get(unitsPerPack) ?? stockByUnits.get(1),
    unitsPerPack,
  });
  return [
    variant(DEMO_VARIANT_ID, 'Unidad', 1),
    ...demoPackSizes.map(units => variant(demoPackVariantId(units), `Pack de ${units} unidades`, units)),
  ];
}

export function demoCartProduct(id: string) {
  const product = products.find(candidate => candidate.id === id);
  const variants = demoVariantDefinitions(id);
  if (!product || !variants.length) return undefined;
  return {
    id: product.id,
    slug: product.slug,
    displayName: product.name,
    productName: product.category,
    primaryImage: product.image,
    mode: 'demo' as const,
    packVariants: variants.map(variant => ({ ...variant, price: variant.priceCents / 100 })),
  };
}

export function priceDemoOrder(input: CheckoutInput) {
  const lines = new Set<string>();
  const items = input.items.map(item => {
    const product = products.find(candidate => candidate.id === item.productId);
    const variant = demoVariantDefinitions(item.productId).find(candidate => candidate.id === item.variantId);
    const key = `${item.productId}:${item.variantId}`;
    if (!product || !variant) throw new Error('DEMO_PRODUCT_UNAVAILABLE');
    if (lines.has(key)) throw new Error('DEMO_DUPLICATE_LINE');
    lines.add(key);
    return {
      productId: product.id,
      productName: product.name,
      variantId: variant.id,
      variantLabel: variant.label,
      unitsPerPack: variant.unitsPerPack ?? 1,
      quantity: item.quantity,
      unitPriceCents: variant.priceCents,
      lineTotalCents: variant.priceCents * item.quantity,
    };
  });
  return { items, subtotalCents: items.reduce((sum, item) => sum + item.lineTotalCents, 0) };
}
