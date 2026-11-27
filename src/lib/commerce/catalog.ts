import { approvedPackSizes, permittedCatalogProduct, products, publishedProducts, type Product } from '@/data/products';
import { demoCartProduct, localDemoCommerceEnabled } from './demo-catalog';

export const localStorefrontEnabled = localDemoCommerceEnabled;
export const storefrontProducts = localStorefrontEnabled ? products : publishedProducts;
export const storefrontCategories = ['Todos', ...Array.from(new Set(storefrontProducts.map(product => product.category)))];
export function storefrontProductBySlug(slug: string) {
  return storefrontProducts.find(product => product.slug === slug);
}

export const CART_STORAGE_KEY = localStorefrontEnabled ? 'saludonnet-demo-cart-v1' : 'saludonnet-cart-v2';
export const CART_EVENT = 'saludonnet:cart-change';
export const SHIPPING_CENTS = 0;
export const MAX_QUANTITY = 10;
export const MAX_ITEMS = 20;
export const MAX_UNITS = 50;
export const MAX_TOTAL_CENTS = 200000;

function approvedVariantUnits(units?: number) {
  return units === undefined || units === 1 || approvedPackSizes.some(size => size === units);
}

// A positive allowlist: unreviewed drafts and unverified prices never enter checkout.
export function eligibleProduct(product: Product): boolean {
  const review = product.commerce;
  return permittedCatalogProduct(product) && product.availability === 'disponible' && product.currency === 'EUR'
    && Boolean(review
      && /^\d{4}-\d{2}-\d{2}$/.test(review.reviewedAt) && review.reviewReference.trim()
      && review.variants.length && new Set(review.variants.map(v => v.id)).size === review.variants.length
      && review.variants.every(v => v.id && v.label && Number.isSafeInteger(v.priceCents) && v.priceCents > 0 && v.priceCents <= MAX_TOTAL_CENTS && approvedVariantUnits(v.unitsPerPack)));
}

export function purchasableProducts(catalog: readonly Product[] = products) {
  return catalog.filter(eligibleProduct);
}

export function cartProduct(id: string) {
  const product = purchasableProducts().find(p => p.id === id);
  if (!product) return undefined;
  return {
    id: product.id, slug: product.slug, displayName: product.name, productName: product.category,
    primaryImage: product.image, mode: 'verified' as const,
    packVariants: product.commerce!.variants.filter(v => v.available).map(v => ({ ...v, price: v.priceCents / 100 })),
  };
}

export function interactiveCartProduct(id: string) {
  return localStorefrontEnabled ? demoCartProduct(id) ?? cartProduct(id) : cartProduct(id);
}

export function cartLineId(id: string, variantId: string) { return `${id}::${variantId}`; }
