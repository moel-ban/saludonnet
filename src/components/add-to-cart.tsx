'use client';

import { Check, Minus, Plus, ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from './cart-provider';
import { interactiveCartProduct, MAX_QUANTITY } from '@/lib/commerce/catalog';

type AddToCartProps = {
  id: string;
  available: boolean;
  variantId?: string;
  quantityUnit?: 'unidad' | 'pack';
};

export function AddToCart({ id, available, variantId, quantityUnit = 'unidad' }: AddToCartProps) {
  const canPurchase = available && Boolean(interactiveCartProduct(id)?.packVariants.length);
  const { add, hydrated } = useCart();
  const [quantity, setQuantity] = useState(1);
  const quantityLabel = quantityUnit === 'pack'
    ? `${quantity} ${quantity === 1 ? 'pack' : 'packs'}`
    : `${quantity} ${quantity === 1 ? 'unidad' : 'unidades'}`;
  const addedLabel = quantity === 1
    ? `${quantityLabel} ${quantityUnit === 'pack' ? 'añadido' : 'añadida'}`
    : `${quantityLabel} ${quantityUnit === 'pack' ? 'añadidos' : 'añadidas'}`;
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 2400);
    return () => window.clearTimeout(timer);
  }, [added]);

  const controlsDisabled = !canPurchase || !hydrated;

  return <div className="detail-add-to-cart">
    <div className="detail-quantity-field">
      <span className="detail-control-label">Cantidad</span>
      <div className="detail-quantity-control" role="group" aria-label="Seleccionar cantidad">
        <button type="button" disabled={controlsDisabled || quantity === 1} onClick={() => setQuantity(value => Math.max(1, value - 1))} aria-label="Reducir cantidad"><Minus size={17} aria-hidden/></button>
        <output aria-live="polite" aria-label={quantityLabel}>{quantity}</output>
        <button type="button" disabled={controlsDisabled || quantity === MAX_QUANTITY} onClick={() => setQuantity(value => Math.min(MAX_QUANTITY, value + 1))} aria-label="Aumentar cantidad"><Plus size={17} aria-hidden/></button>
      </div>
    </div>
    <button
      type="button"
      className={`button button-green detail-add-button${added ? ' is-added' : ''}`}
      disabled={controlsDisabled}
      onClick={() => { add(id, quantity, variantId); setAdded(true); }}
    >
      {added ? <Check size={18} aria-hidden/> : <ShoppingCart size={18} aria-hidden/>}
      {!canPurchase ? 'Producto no disponible' : !hydrated ? 'Cargando carrito…' : added ? 'Añadido al carrito' : 'Añadir al carrito'}
    </button>
    <p className="detail-cart-feedback" aria-live="polite">{added ? `${addedLabel} correctamente.` : '\u00a0'}</p>
  </div>;
}
