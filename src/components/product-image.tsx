'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

type ProductImageProps = {
  src?: string;
  alt?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function ProductImage({ src, alt = 'Fotografía del producto', sizes, priority = false, className = '' }: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const validSrc = src && failedSrc !== src ? src : null;

  if (!validSrc) {
    return <div className={`product-image-fallback ${className}`} role="img" aria-label="Imagen próximamente"><ImageIcon aria-hidden size={28}/><span>Imagen próximamente</span></div>;
  }

  return <Image src={validSrc} alt={alt} fill sizes={sizes} preload={priority} onError={() => setFailedSrc(validSrc)} className={className}/>;
}
