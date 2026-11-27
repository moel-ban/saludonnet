import { CartProvider } from '@/components/cart-provider';

export default function ShopLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <CartProvider>{children}</CartProvider>;
}
