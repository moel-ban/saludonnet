'use client';

import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { CART_EVENT, CART_STORAGE_KEY } from '@/lib/commerce/catalog';
import { normalizeCart } from './cart-provider';

function storedCount() {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
    return normalizeCart(value).reduce((sum, entry) => sum + entry.quantity, 0);
  } catch {
    return 0;
  }
}

export function CartIndicator() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const refresh = () => setCount(storedCount());
    refresh();
    window.addEventListener(CART_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(CART_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return <a href="/carrito" className="cart-link" aria-label={`Cesta, ${count} ${count === 1 ? 'artículo' : 'artículos'}`}>
    <ShoppingBag aria-hidden size={19}/><span aria-hidden>{count}</span><span className="cart-link-label">Cesta</span>
  </a>;
}
