export type CategorySlug =
  | "gold"
  | "diamond"
  | "silver"
  | "artificial"
  | "bridal"
  | "mens";

export interface Subcategory {
  name: string;
  slug: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  subcategories: Subcategory[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  subcategory: string;
  /** Regular price in PKR */
  price: number;
  /** Discounted price in PKR, when on sale */
  salePrice?: number;
  images: string[];
  description: string;
  material: string;
  sizes?: string[];
  weight?: string;
  stock: number;
  inStock: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  rating: number;
  reviewCount: number;
  /** Demo specification fields — not a metal assay or gemological certificate */
  purity?: string;
  metalWeight?: string;
  diamondSpecs?: string;
  makingCharges?: number;
  certification?: string | null;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  subcategory: string;
  size?: string;
  qty: number;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  province: string;
  city: string;
  area: string;
  address: string;
  postalCode: string;
}

export type PaymentMethod =
  | "cod"
  | "bank-transfer"
  | "easypaisa"
  | "jazzcash"
  | "online";

export type DeliveryOption = "standard" | "express";

export type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered";

export interface Order {
  id: string;
  createdAt: string;
  items: CartItem[];
  address: ShippingAddress;
  paymentMethod: PaymentMethod;
  delivery: DeliveryOption;
  subtotal: number;
  deliveryCharges: number;
  discount: number;
  total: number;
  status: OrderStatus;
  demo: true;
}

export interface DemoUser {
  name: string;
  email: string;
  /** true for the local demo account, false for Supabase Auth */
  demo: boolean;
}

export interface AdminOrder {
  id: string;
  customer: string;
  city: string;
  items: number;
  total: number;
  status: OrderStatus;
  date: string;
  payment: string;
}
