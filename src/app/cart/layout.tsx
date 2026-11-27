import { metadataFor } from '@/lib/seo';
import { CartProvider } from '@/components/cart-provider';

export const metadata = metadataFor('/cart');

export default function CartLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <CartProvider>{children}</CartProvider>;
}
