'use client';

import Link from 'next/link';
import { ArrowRight, Check, ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Product } from '@/data/products';
import { verificationLabel, type VerificationStatus } from '@/data/informational-medicines';
import { moneyFromCents } from '@/lib/store';
import { useCart } from './cart-provider';
import { PackChoice } from './pack-choice';
import { ProductImage } from './product-image';
import { interactiveCartProduct } from '@/lib/commerce/catalog';
import styles from './product-card.module.css';

export type InformationalCardData = {
  href: string;
  badge: string;
  ingredient: string;
  ingredientStatus: VerificationStatus;
  concentration?: string;
  concentrationStatus?: VerificationStatus;
};

export type CardProduct = {
  id: string;
  slug: string;
  name: string;
  description: string | string[];
  category: string;
  image?: string;
  imageAlt?: string;
  availability?: 'disponible' | 'agotado' | 'proximamente';
  commerce?: Product['commerce'];
  badge?: string;
  informational?: InformationalCardData;
};

type ProductCardProps = {
  product: CardProduct;
  informational?: InformationalCardData;
  variant?: 'default' | 'catalog';
};

function mediaTone(category: string) {
  const normalized = category.toLocaleLowerCase('es');
  if (normalized.includes('sildenafilo') || normalized.includes('viagra')) return styles.mediaBlue;
  if (normalized.includes('tadalafilo') || normalized.includes('cialis')) return styles.mediaGreen;
  if (normalized.includes('combinaci') || normalized.includes('kamagra') || normalized.includes('dapoxetina')) return styles.mediaBeige;
  let hash = 0;
  for (let index = 0; index < normalized.length; index += 1) hash = (hash + normalized.charCodeAt(index)) % 3;
  return [styles.mediaBlue, styles.mediaGreen, styles.mediaBeige][hash];
}

export function ProductCard({ product, informational, variant = 'default' }: ProductCardProps) {
  const { add, hydrated } = useCart();
  const [added, setAdded] = useState(false);
  const [selectedVariantId, setSelectedVariantId] = useState('');
  const cart = informational ? undefined : interactiveCartProduct(product.id);
  const packVariants = cart?.packVariants ?? [];
  const firstVariant = packVariants[0];
  const defaultVariant = packVariants.find(variant => variant.isDefault) ?? firstVariant;
  const selectedVariant = packVariants.find(variant => variant.id === selectedVariantId) ?? defaultVariant;
  const displayVariant = selectedVariant ?? product.commerce?.variants[0];
  const lowestVariant = packVariants.reduce((lowest, variant) => !lowest || variant.priceCents < lowest.priceCents ? variant : lowest, undefined as (typeof packVariants)[number] | undefined);
  const lowestCompareAt = packVariants
    .map(variant => variant.compareAtPriceCents)
    .filter((price): price is number => typeof price === 'number' && price > (lowestVariant?.priceCents ?? 0))
    .sort((a, b) => a - b)[0];
  const canAdd = hydrated && Boolean(firstVariant);
  const cardDescription = Array.isArray(product.description) ? product.description[0] : product.description;

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 2200);
    return () => window.clearTimeout(timer);
  }, [added]);

  const availabilityLabel = cart?.mode === 'demo'
    ? 'En catálogo'
    : product.availability === 'disponible'
    ? 'Disponible'
    : product.availability === 'agotado'
      ? 'Agotado'
      : 'Próximamente';

  if (variant === 'catalog' && informational) {
    const ingredientLine = [informational.ingredient, informational.concentration].filter(Boolean).join(' · ');

    return <article className={styles.card} data-product-id={product.id} data-preview="informational">
      <div className={`${styles.media} ${mediaTone(product.category)}`}>
        <ProductImage src={product.image} alt={product.imageAlt || `Imagen informativa de ${product.name}`} sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 33vw" className={styles.image}/>
        <span className={styles.badge}>{product.category}</span>
      </div>
      <div className={styles.body}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{ingredientLine}</p>
          <Link className={styles.name} href={informational.href}>{product.name}</Link>
          <p className={styles.description}>{cardDescription}</p>
        </div>
        <div className={styles.footer}>
          <div className={styles.info}>
            <strong>{informational.badge}</strong>
            <span>{verificationLabel[informational.ingredientStatus]}</span>
          </div>
          <Link className={styles.cta} href={informational.href}>Ver producto</Link>
        </div>
      </div>
    </article>;
  }

  if (variant === 'catalog') {
    return <article className={styles.card} data-product-id={product.id} data-commerce-mode={cart?.mode}>
      <Link href={`/shop/${product.slug}`} className={`${styles.media} ${mediaTone(product.category)}`} aria-label={`Ver ${product.name}`}>
        <ProductImage src={product.image} alt={product.imageAlt || `Fotografía de ${product.name}`} sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 33vw" className={styles.image}/>
        <span className={styles.badge}>{product.category}</span>
        {product.badge ? <span className={`${styles.badge} ${styles.saleBadge}`}>{product.badge}</span> : null}
      </Link>
      <div className={styles.body}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{product.category}</p>
          <Link className={styles.name} href={`/shop/${product.slug}`}>{product.name}</Link>
          <p className={styles.description}>{product.description}</p>
        </div>
        <div className={styles.commerceControls}>
          <PackChoice variants={packVariants} value={displayVariant?.id ?? ''} onChange={setSelectedVariantId} layout="select"/>
          <div className={styles.priceRow}>
            <span className={styles.priceLabel}>Desde</span>
            <strong className={styles.priceValue}>{lowestVariant ? moneyFromCents(lowestVariant.priceCents) : 'Pendiente'}</strong>
            {lowestCompareAt ? (
              <del className={styles.comparePrice}>{moneyFromCents(lowestCompareAt)}</del>
            ) : null}
          </div>
          <button
            type="button"
            className={`${styles.addButton}${added ? ` ${styles.added}` : ''}`}
            disabled={!canAdd}
            aria-label={canAdd ? `Añadir ${product.name} al carrito` : `${product.name}: compra no disponible`}
            onClick={() => { add(product.id, 1, selectedVariant?.id); setAdded(true); }}
          >
            {added ? <Check size={17} aria-hidden/> : <ShoppingCart size={17} aria-hidden/>}
            <span>{!firstVariant ? 'No disponible' : !hydrated ? 'Cargando…' : added ? 'Añadido' : 'Añadir al carrito'}</span>
          </button>
          <span className={styles.feedback} aria-live="polite">{added ? 'Añadido al carrito' : ''}</span>
        </div>
        <div className={styles.footer}>
          <div className={styles.info}>
            <strong>{availabilityLabel}</strong>
          </div>
          <Link className={styles.cta} href={`/shop/${product.slug}`}>Ver producto</Link>
        </div>
      </div>
    </article>;
  }

  if (informational) {
    return <article className="product-card" data-product-id={product.id} data-preview="informational">
      <div className="product-photo">
        <ProductImage src={product.image} alt={product.imageAlt || `Imagen informativa de ${product.name}`} sizes="(max-width: 360px) 100vw, (max-width: 780px) 50vw, (max-width: 1080px) 33vw, 25vw" className="product-illustration"/>
        <span className="availability-badge proximamente">{informational.badge}</span>
      </div>
      <div className="product-card-body">
        <div className="product-card-copy">
          <span className="product-category">{product.category}</span>
          <Link className="product-name" href={informational.href}>{product.name}</Link>
          <p className="product-card-description">{cardDescription}</p>
        </div>
        <div className="product-card-purchase">
          <div className="product-card-price"><span>Precio</span><strong className="product-price">Pendiente</strong></div>
          <button type="button" className="add-button" disabled aria-label={`${product.name}: solo información`}>
            <ShoppingCart size={17} aria-hidden/>
            <span>No disponible</span>
          </button>
          <span className="product-card-feedback" aria-live="polite"></span>
          <Link className="product-card-link" href={informational.href}>Ver ficha informativa <ArrowRight size={14} aria-hidden/></Link>
        </div>
      </div>
    </article>;
  }

  return <article className="product-card" data-product-id={product.id} data-commerce-mode={cart?.mode}>
    <Link href={`/shop/${product.slug}`} className="product-photo" aria-label={`Ver ${product.name}`}>
      <ProductImage src={product.image} alt={product.imageAlt || `Fotografía de ${product.name}`} sizes="(max-width: 360px) 100vw, (max-width: 780px) 50vw, (max-width: 1080px) 33vw, 25vw" className="product-illustration"/>
      <span className={`availability-badge ${cart?.mode === 'demo' ? 'disponible' : product.availability ?? 'proximamente'}`}>{availabilityLabel}</span>
      {product.badge ? <span className="availability-badge disponible">{product.badge}</span> : null}
    </Link>
    <div className="product-card-body">
      <div className="product-card-copy">
        <span className="product-category">{product.category}</span>
        <Link className="product-name" href={`/shop/${product.slug}`}>{product.name}</Link>
        <p className="product-card-description">{product.description}</p>
      </div>
      <div className="product-card-purchase">
        <PackChoice variants={packVariants} value={displayVariant?.id ?? ''} onChange={setSelectedVariantId} layout="select"/>
         <div className="product-card-price">
           <span>Precio</span>
           <strong className="product-price">{lowestVariant ? moneyFromCents(lowestVariant.priceCents) : 'Pendiente'}</strong>
           {lowestCompareAt ? (
             <del className="product-compare-price">{moneyFromCents(lowestCompareAt)}</del>
           ) : null}
        </div>
        <button
          type="button"
          className={`add-button${added ? ' is-added' : ''}`}
          disabled={!canAdd}
          aria-label={canAdd ? `Añadir ${product.name} al carrito` : `${product.name}: compra no disponible`}
          onClick={() => { add(product.id, 1, selectedVariant?.id); setAdded(true); }}
        >
          {added ? <Check size={17} aria-hidden/> : <ShoppingCart size={17} aria-hidden/>}
          <span>{!firstVariant ? 'No disponible' : !hydrated ? 'Cargando…' : added ? 'Añadido' : 'Añadir al carrito'}</span>
        </button>
        <span className="product-card-feedback" aria-live="polite">{added ? 'Añadido al carrito' : ''}</span>
        <Link className="product-card-link" href={`/shop/${product.slug}`}>Ver detalles <ArrowRight size={14} aria-hidden/></Link>
      </div>
    </div>
  </article>;
}
