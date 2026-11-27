export type OrderStatus = 'draft' | 'pending' | 'confirmed' | 'cancelled' | 'fulfilled';
export type NotificationStatus = 'not_requested' | 'pending' | 'sent' | 'failed';

export type CustomerContactDetails = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  postalCode: string;
  city: string;
  province: string;
  countryCode: string;
};

export type SelectedVariantRecord = {
  id: string;
  label: string;
  unitCount: number | null;
  unitPrice: number;
  currency: 'EUR';
};

export type OrderItemRecord = {
  productId: string;
  productName: string;
  image: string;
  selectedVariant: SelectedVariantRecord;
  quantity: number;
  lineTotal: number;
};

export type OrderRecord = {
  id: string;
  createdAt: string;
  customer: CustomerContactDetails;
  items: OrderItemRecord[];
  subtotal: number;
  shipping: number;
  total: number;
  currency: 'EUR';
  status: OrderStatus;
  notificationStatus: NotificationStatus;
};
