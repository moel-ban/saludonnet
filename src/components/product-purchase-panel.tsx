'use client';

import { useState } from 'react';
import { AddToCart } from './add-to-cart';
import { PackChoice, type PackChoiceVariant } from './pack-choice';
import styles from './pack-choice.module.css';
import { moneyFromCents } from '@/lib/store';

export function ProductPurchasePanel({ id, variants }: { id: string; variants: readonly PackChoiceVariant[] }) {
  const defaultVariant = variants.find(candidate => candidate.isDefault) ?? variants[0];
  const [selectedId, setSelectedId] = useState(defaultVariant?.id ?? '');
  const variant = variants.find(candidate => candidate.id === selectedId) ?? defaultVariant;

  if (!variant) {
    return <div className="detail-purchase-panel" data-selected-price-cents="0">
      <div className="catalog-preview-note"><strong>Compra no disponible.</strong><span>Esta referencia no tiene una presentación disponible para la venta.</span></div>
    </div>;
  }

  const units = variant.unitsPerPack ?? 1;
  const isPack = units > 1;
  const stockAvailable = typeof variant.stock !== 'number' || variant.stock > 0;
  const stockLabel = typeof variant.stock === 'number'
    ? `${stockAvailable ? 'Disponible' : 'Agotado'}${stockAvailable ? ` · ${variant.stock} uds.` : ''}`
    : 'Pedido disponible';

  return <div className="detail-purchase-panel" data-selected-variant={variant.id} data-selected-units={units} data-selected-price-cents={variant.priceCents}>
    <div className="detail-purchase-heading">
        <div className="detail-purchase-price"><span>Precio</span><strong>{moneyFromCents(variant.priceCents)}</strong>{variant.compareAtPriceCents && variant.compareAtPriceCents > variant.priceCents ? <del className="product-compare-price">{moneyFromCents(variant.compareAtPriceCents)}</del> : null}</div>
      <span className={`detail-stock-badge ${stockAvailable ? 'is-available' : 'is-unavailable'}`}>{stockLabel}</span>
    </div>
    <PackChoice variants={variants} value={variant.id} onChange={setSelectedId} layout="buttons"/>
    <div className="detail-presentation"><span>Presentación</span><strong>{variant.unitsPerPack && variant.unitsPerPack > 1 && /^\d+\s+Unidades$/i.test(variant.label) ? `Pack de ${variant.unitsPerPack} unidades` : variant.label}</strong></div>
    <p className={styles.packNote}>{isPack ? `${units} unidades por pack. La cantidad se cuenta en packs.` : 'Cantidad en unidades.'}</p>
    <AddToCart id={id} available variantId={variant.id} quantityUnit={isPack ? 'pack' : 'unidad'}/>
    <p className="detail-purchase-note">La disponibilidad definitiva se confirmará durante la preparación.</p>
  </div>;
}
