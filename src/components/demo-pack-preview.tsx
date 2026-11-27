'use client';

import { useState } from 'react';
import { Check, PackageOpen } from 'lucide-react';
import { approvedPackSizes, products } from '@/data/products';
import { interactiveCartProduct } from '@/lib/commerce/catalog';
import { demoVariantDefinitions } from '@/lib/commerce/demo-catalog';
import { moneyFromCents } from '@/lib/store';
import { useCart } from './cart-provider';
import styles from './demo-pack-preview.module.css';

const demoProductId = 'P1';

export function DemoPackPreview() {
  const [units, setUnits] = useState<number>(10);
  const [added, setAdded] = useState(false);
  const { add, hydrated } = useCart();
  const product = products.find(item => item.id === demoProductId);
  const cartProduct = interactiveCartProduct(demoProductId);
  const variants = demoVariantDefinitions(demoProductId);
  const variant = variants.find(candidate => candidate.unitsPerPack === units);
  const unitPriceCents = variants[0]?.priceCents;
  const available = Boolean(product && cartProduct && variant && unitPriceCents !== undefined);

  if (!available || !variant || unitPriceCents === undefined) {
    return <section className={styles.section} data-pack-selector="unavailable">
      <h2>Selector de presentaciones de demostración</h2>
      <p>Esta vista solo está disponible cuando el carrito local de demostración está activo.</p>
    </section>;
  }

  const totalCents = variant.priceCents;

  return <section className={styles.section} data-pack-selector="available" data-selected-units={units} data-selected-packs={1} data-selected-variant={variant.id} data-demo-total-cents={totalCents} data-add-supported="true" aria-labelledby="demo-pack-title">
    <div className={styles.header}>
      <span className={styles.icon}><PackageOpen size={20} aria-hidden/></span>
      <div>
        <span className={styles.eyebrow}>Comprobación aislada del catálogo de demostración</span>
        <h2 id="demo-pack-title">Presentaciones de 10, 20 y 30 unidades</h2>
        <p>Se usa una referencia cosmética de demostración, nunca un medicamento ni un producto publicado.</p>
      </div>
    </div>

    <div className={styles.options} role="group" aria-label="Elige la presentación de demostración">
      {approvedPackSizes.map(pack => {
        const option = variants.find(candidate => candidate.unitsPerPack === pack);
        return <button
          key={pack}
          type="button"
          className={`${styles.option}${units === pack ? ` ${styles.selected}` : ''}`}
          aria-pressed={units === pack}
          data-pack-option={pack}
          onClick={() => { setUnits(pack); setAdded(false); }}
        >
          <strong>{pack} unidades</strong>
          <span>{moneyFromCents(option?.priceCents ?? 0)}</span>
        </button>;
      })}
    </div>

    <div className={styles.summary}>
      <div>
        <span>Precio unitario de demostración</span>
        <strong>{moneyFromCents(unitPriceCents)}</strong>
      </div>
      <div>
        <span>Total de la presentación seleccionada</span>
        <strong data-demo-total>{moneyFromCents(totalCents)}</strong>
      </div>
    </div>

    <button
      type="button"
      className={styles.addButton}
      disabled={!hydrated}
      onClick={() => { add(demoProductId, 1, variant.id); setAdded(true); }}
    >
      {added ? <Check size={16} aria-hidden/> : null}
      {!hydrated
        ? 'Cargando carrito…'
        : added
          ? 'Añadido al carrito local'
          : `Añadir 1 pack de ${units} unidades al carrito local`}
    </button>

    <p className={styles.note} aria-live="polite">
      El carrito existente sigue contando las unidades por línea con el límite de 10; cada pack se añade como una sola línea.
      La cantidad del carrito indica packs pedidos y el precio de la variante incluye las unidades del pack.
      No hay descuentos y este borrador no forma parte del catálogo comprable.
    </p>
  </section>;
}
