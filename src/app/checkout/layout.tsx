import { metadataFor } from '@/lib/seo';
import { CartProvider } from '@/components/cart-provider';

export const metadata = metadataFor('/checkout');

export default function CheckoutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <CartProvider>{children}</CartProvider>;
}
