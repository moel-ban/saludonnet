export const BUSINESS_INFO = {
  name: 'saludonnet',
  market: 'España',
  ownerSupplied: {
    commercialActivity: 'active',
    pharmacyAuthorizationClaimed: true,
    paymentMethod: 'cash_on_delivery',
    deliveryCoverage: 'España',
    deliveryService: '24 horas',
  },
  application: {
    checkoutSubmitsOrders: false,
    processesPayments: false,
    createsTracking: false,
    storesCustomerData: false,
  },
  pendingConfirmation: [
    'Identificación y datos registrales de la autorización farmacéutica',
    'Correo o teléfono comercial público',
    'Inclusión de impuestos en los precios mostrados',
    'Condiciones, zonas y hora límite del servicio de 24 horas',
    'Coste de envío definitivo',
    'Disponibilidad y elegibilidad de cada producto para venta online',
  ],
} as const;
