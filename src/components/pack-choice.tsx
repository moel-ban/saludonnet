'use client';

import { moneyFromCents } from '@/lib/store';
import styles from './pack-choice.module.css';

export type PackChoiceVariant = {
  id: string;
  label: string;
  priceCents: number;
  compareAtPriceCents?: number;
  unitsPerPack?: number;
  available?: boolean;
  isDefault?: boolean;
};

type PackChoiceProps = {
  variants: readonly PackChoiceVariant[];
  value: string;
  onChange: (id: string) => void;
  layout?: 'select' | 'buttons';
};

export function PackChoice({ variants, value, onChange, layout = 'buttons' }: PackChoiceProps) {
  const options = variants.filter(variant => variant.available !== false);
  if (options.length < 2) return null;

  if (layout === 'select') {
    return <label className={styles.selectLabel}>Presentación
      <select className={styles.select} value={value} onChange={event => onChange(event.target.value)} data-pack-choice="select">
        {options.map(variant => <option key={variant.id} value={variant.id}>{variant.label} · {moneyFromCents(variant.priceCents)}</option>)}
      </select>
    </label>;
  }

  return <div className={styles.group} role="radiogroup" aria-label="Seleccionar presentación" data-pack-choice="buttons">
    {options.map(variant => <button
      key={variant.id}
      type="button"
      role="radio"
      aria-checked={variant.id === value}
      className={styles.option}
      data-variant-id={variant.id}
      onClick={() => onChange(variant.id)}
    >
      <span>{variant.label}</span>
        <span className={styles.optionPrice}>
          {moneyFromCents(variant.priceCents)}
          {variant.compareAtPriceCents && variant.compareAtPriceCents > variant.priceCents ? (
            <del className={styles.optionCompare}>{moneyFromCents(variant.compareAtPriceCents)}</del>
          ) : null}
        </span>
    </button>)}
  </div>;
}
