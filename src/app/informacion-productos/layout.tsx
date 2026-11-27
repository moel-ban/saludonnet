import { CartProvider } from '@/components/cart-provider';

export default function InformationalProductsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <CartProvider>{children}</CartProvider>;
}
