import { metadataFor } from '@/lib/seo';
import { CartProvider } from '@/components/cart-provider';

export const metadata = metadataFor('/cart');

export default function CarritoLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <CartProvider>{children}</CartProvider>;
}
