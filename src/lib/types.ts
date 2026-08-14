export type Product = {
  id: string;
  name: string;
  kind: string;
  price: number; // In PKR
  size: string;
  image: string;
  tint: string;
  description: string;
  fullIngredients: string[];
  howToUse: string;
  skinTypes: string[];
  stockCount: number;
  rating: number; // Average rating out of 5
  reviewCount: number;
  isFeatured?: boolean;
};

export type OrderItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  image: string;
};

export type PaymentMethod = 'COD' | 'CARD' | 'JAZZCASH' | 'EASYPAISA';
export type PaymentStatus = 'PENDING' | 'PAID';
export type OrderStatus = 'PENDING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export type Order = {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  city: string;
  postalCode?: string;
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentRef?: string;
  orderStatus: OrderStatus;
  notes?: string;
  createdAt: string;
};

export type Subscriber = {
  id: string;
  email: string;
  createdAt: string;
};

export type Review = {
  id: string;
  productId: string;
  productName: string;
  name: string;
  rating: number; // 1 to 5
  quote: string;
  skinType?: string;
  city?: string;
  createdAt: string;
  status: 'APPROVED' | 'PENDING';
};

export type Announcement = {
  id: string;
  text: string;
  active: boolean;
};
