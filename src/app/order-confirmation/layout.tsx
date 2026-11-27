import { metadataFor } from '@/lib/seo';

export const metadata = metadataFor('/order-confirmation');

export default function OrderConfirmationLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
