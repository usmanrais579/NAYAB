export type Language = 'en' | 'ur';

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Ordered on Markaz'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled'
  | 'Returned';

export type PaymentMethod = 'COD' | 'Easypaisa';
export type PaymentStatus = 'Unpaid' | 'Verifying' | 'Paid';

export type SizeOption = 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'One Size';

export interface ProductColor {
  name: string;
  nameUr: string;
  hex: string;
}

export interface ProductVariant {
  size: SizeOption;
  color: string;
  stock: number;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  nameUr: string;
  image: string;
  visualKey: string;
  order: number;
  active: boolean;
  productCount?: number;
}

export interface PublicProduct {
  id: string;
  slug: string;
  name: string;
  nameUr: string;
  categoryId: string;
  categoryName: string;
  categoryNameUr: string;
  description: string;
  descriptionUr: string;
  fabricCare: string;
  fabricCareUr: string;
  images: string[];
  visualKey: string;
  sellingPrice: number;
  oldPrice?: number;
  colors: ProductColor[];
  sizes: SizeOption[];
  variants: ProductVariant[];
  totalStock: number;
  featured: boolean;
  newArrival: boolean;
  bestSeller: boolean;
  active: boolean;
  createdAt: string;
}

export interface AdminProduct extends PublicProduct {
  markazPrice: number;
  markup: number;
  markazUrl: string;
  markazNote: string;
}

export interface Banner {
  id: string;
  heading: string;
  headingUr: string;
  subtext: string;
  subtextUr: string;
  buttonText: string;
  buttonTextUr: string;
  buttonLink: string;
  desktopImage: string;
  mobileImage: string;
  order: number;
  startDate?: string;
  endDate?: string;
  active: boolean;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  nameUr: string;
  image: string;
  visualKey: string;
  size: SizeOption;
  color: string;
  colorHex: string;
  sellingPrice: number;
  quantity: number;
}

export interface OrderTimelineEntry {
  status: OrderStatus;
  timestamp: string;
  note?: string;
}

export interface PublicOrderItem {
  productId: string;
  name: string;
  nameUr: string;
  image: string;
  visualKey: string;
  size: SizeOption;
  color: string;
  quantity: number;
  sellingPrice: number;
}

export interface AdminOrderItem extends PublicOrderItem {
  markazPrice: number;
}

export interface PublicOrderReceipt {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  email?: string;
  city: string;
  address: string;
  notes?: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  courierTrackingNumber?: string;
  courierNote?: string;
  items: PublicOrderItem[];
  subtotal: number;
  deliveryCharges: number;
  total: number;
  timeline: OrderTimelineEntry[];
  createdAt: string;
}

export interface AdminOrder extends Omit<PublicOrderReceipt, 'items'> {
  items: AdminOrderItem[];
  easypaisaTxnId?: string;
  easypaisaScreenshot?: string;
  markazPlaced: boolean;
  markazOrderNumber?: string;
  internalNotes?: string;
  estimatedProfit: number;
}

export interface PolicyDocument {
  title: string;
  titleUr: string;
  content: string;
  contentUr: string;
  updatedAt: string;
}

export interface StorePolicies {
  privacy: PolicyDocument;
  returns: PolicyDocument;
  delivery: PolicyDocument;
}

export interface PublicStoreSettings {
  storeName: string;
  tagline: string;
  taglineUr: string;
  deliveryCharges: number;
  freeDeliveryMinimum: number;
  codEnabled: boolean;
  easypaisaEnabled: boolean;
  easypaisaTitle: string;
  easypaisaNumber: string;
  easypaisaInstructions: string;
  easypaisaInstructionsUr: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  addressUr: string;
  workingHours: string;
  workingHoursUr: string;
  socialInstagram: string;
  socialFacebook: string;
  policies: StorePolicies;
}

export interface AdminStoreSettings extends PublicStoreSettings {
  defaultMarkup: number;
}

export interface ContactInquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  message: string;
  createdAt: string;
}

export interface DashboardAnalytics {
  totalOrders: number;
  pendingOrders: number;
  totalSales: number;
  estimatedProfit: number;
  salesSeries: { label: string; sales: number; orders: number }[];
  ordersByStatus: { status: OrderStatus; count: number }[];
  topProducts: { id: string; name: string; unitsSold: number; revenue: number }[];
  lowStockProducts: { id: string; name: string; totalStock: number; categoryName: string }[];
  recentOrders: AdminOrder[];
}
