export type ProductCategory = 'All' | 'Croissants' | 'Artisan Bread' | 'Cakes' | 'Pastries';

export interface Product {
  _id?: string;
  id: string;
  name: string;
  frenchName: string;
  slug?: string;
  category: 'Croissants' | 'Artisan Bread' | 'Cakes' | 'Pastries' | string;
  price: number;
  description: string;
  longDescription: string;
  image: string;
  badge?: string;
  isBestseller?: boolean;
  fermentationTime?: string;
  ingredients: string[];
  allergens: string[];
  tastingNotes: string[];
  calories?: number;
  weight?: string;
  stock?: number;
  lowStockThreshold?: number;
  isActive?: boolean;
  ratings?: {
    average: number;
    count: number;
  };
}

export interface CartItem {
  _id?: string;
  product: Product;
  quantity: number;
  specialInstructions?: string;
  price?: number;
  itemTotal?: number;
  isOutOfStock?: boolean;
}

export interface UserProfile {
  id: string;
  _id?: string;
  name: string;
  email: string;
  phone?: string;
  role: 'customer' | 'admin';
  wishlist?: string[] | any[];
  permissions?: string[];
}

export interface AddressItem {
  _id: string;
  fullName: string;
  phone: string;
  street: string;
  apartment?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface ProductReview {
  _id: string;
  product: string;
  user: string;
  userName: string;
  rating: number;
  comment: string;
  verifiedPurchase: boolean;
  createdAt: string;
}

export interface OrderStatusHistory {
  status: string;
  timestamp: string;
  note?: string;
}

export interface OrderDetails {
  _id?: string;
  orderNumber: string;
  customerName: string;
  email: string;
  phone?: string;
  fulfillmentType: 'pickup' | 'delivery';
  pickupTime?: string;
  address?: string;
  shippingAddress?: {
    street: string;
    apartment?: string;
    city: string;
    state?: string;
    postalCode: string;
    country?: string;
  };
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentMethod: 'razorpay' | 'cod' | 'card';
  orderStatus: 'Pending' | 'Confirmed' | 'Preparing' | 'Out for delivery' | 'Delivered' | 'Cancelled';
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  statusHistory?: OrderStatusHistory[];
  timestamp?: string;
  createdAt?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  publicationOrCity: string;
  quote: string;
  rating: number;
  verifiedVisit: boolean;
}
