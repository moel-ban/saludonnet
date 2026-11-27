'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { CART_EVENT, CART_STORAGE_KEY, interactiveCartProduct, cartLineId, MAX_QUANTITY, MAX_ITEMS, MAX_UNITS } from '@/lib/commerce/catalog';
type Entry = { id: string; variantId: string; quantity: number };
type CartProduct = NonNullable<ReturnType<typeof interactiveCartProduct>>;
type CartApi = {
  entries: Entry[];
  items: Array<{ lineId: string; product: CartProduct; variant: CartProduct['packVariants'][number]; quantity: number }>;
  count: number; subtotal: number; subtotalCents: number; hydrated: boolean;
  add: (id: string, quantity?: number, variantId?: string) => void;
  update: (lineId: string, quantity: number) => void;
  clear: () => void;
};
const Context = createContext<CartApi | null>(null);
export function normalizeCart(value: unknown): Entry[] {
  if (!Array.isArray(value)) return [];
  const result: Entry[] = [];
  let units = 0;
  for (const entry of value.slice(0, MAX_ITEMS)) {
    if (!entry || typeof entry !== 'object' || typeof entry.id !== 'string' || typeof entry.variantId !== 'string' || !Number.isInteger(entry.quantity) || entry.quantity < 1 || entry.quantity > MAX_QUANTITY) continue;
    if (!interactiveCartProduct(entry.id)?.packVariants.some(v => v.id === entry.variantId)) continue;
    if (result.some(e => e.id === entry.id && e.variantId === entry.variantId) || units + entry.quantity > MAX_UNITS) continue;
    result.push({ id: entry.id, variantId: entry.variantId, quantity: entry.quantity }); units += entry.quantity;
  }
  return result;
}
export function CartProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    let initial: Entry[] = [];
    try { initial = normalizeCart(JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]')); } catch {}
    queueMicrotask(() => { setEntries(initial); setHydrated(true); });
  }, []);
  useEffect(() => {
    if (!hydrated) return;
    try { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(entries)); } catch {}
    window.dispatchEvent(new Event(CART_EVENT));
  }, [entries, hydrated]);
  const add = (id: string, quantity = 1, variantId?: string) => {
    const product = interactiveCartProduct(id);
    const variant = product?.packVariants.find(v => !variantId || v.id === variantId);
    if (!variant || !Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) return;
    setEntries(prev => normalizeCart(prev.some(e => e.id === id && e.variantId === variant.id)
      ? prev.map(e => e.id === id && e.variantId === variant.id ? { ...e, quantity: Math.min(MAX_QUANTITY, e.quantity + quantity) } : e)
      : [...prev, { id, variantId: variant.id, quantity }]));
  };
  const update = (lineId: string, quantity: number) => {
    if (!Number.isInteger(quantity) || quantity > MAX_QUANTITY) return;
    setEntries(prev => normalizeCart(quantity <= 0 ? prev.filter(e => cartLineId(e.id, e.variantId) !== lineId) : prev.map(e => cartLineId(e.id, e.variantId) === lineId ? { ...e, quantity } : e)));
  };
  const items = entries.flatMap(entry => {
    const product = interactiveCartProduct(entry.id);
    const variant = product?.packVariants.find(v => v.id === entry.variantId);
    return product && variant ? [{ lineId: cartLineId(product.id, variant.id), product, variant, quantity: entry.quantity }] : [];
  });
  const subtotalCents = items.reduce((sum, item) => sum + item.variant.priceCents * item.quantity, 0);
  const clear = () => {
    try { localStorage.removeItem(CART_STORAGE_KEY); } catch {}
    setEntries([]); window.dispatchEvent(new Event(CART_EVENT));
  };
  return <Context.Provider value={{ entries, items, count: items.reduce((sum, i) => sum + i.quantity, 0), subtotal: subtotalCents / 100, subtotalCents, hydrated, add, update, clear }}>{children}</Context.Provider>;
}
export function useCart() { const value = useContext(Context); if (!value) throw new Error('useCart must be used in CartProvider'); return value; }
