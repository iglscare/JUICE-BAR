export interface ProductSpec {
  protein: string;
  caffeine: string;
  calories: number;
  sugar: string;
  volume: string;
}

export interface NutritionInfo {
  potassium: string;
  calcium: string;
  vitaminA: string;
  vitaminD: string;
  iron: string;
}

export interface Product {
  id: string;
  name: string;
  subtext: string;
  category: 'elixir' | 'shake' | 'cleanse' | 'shot';
  price: number;
  rating: number;
  reviewsCount: number;
  badge?: string;
  specs: ProductSpec;
  ingredients: string[];
  nutrition: NutritionInfo;
  pairing: string;
  image: string;
  imageUrl?: string;
  inStock?: boolean;
  featured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  customizations?: {
    extraProtein?: boolean;
    extraGinger?: boolean;
  };
}

export interface User {
  email: string;
  name: string;
  isAdmin: boolean;
  avatar?: string;
  role?: string;
}

export type OrderStatus = 'Received' | 'Accepted' | 'Preparing' | 'Ready for Pickup' | 'Completed' | 'Cancelled';

export interface OrderItem {
  productName: string;
  quantity: number;
  price?: number;
  notes?: string;
}

export interface Order {
  id: string;
  tableNumber: string; // e.g. Table #04, VIP Booth #2, Bar Slot #1
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  priority: 'RUSH' | 'VIP' | 'Standard';
  elapsedMinutes: number; // e.g. 4
  date: string;
  time?: string;
  shippingAddress?: string;
  paymentMethod?: string;
}

export interface QRTable {
  id: string;
  tableNumber: string; // e.g. Table #01 or Table 1
  slug: string; // e.g. table-1
  qrUrl: string; // e.g. https://fitnessjuicebar.com/table/1
  qrToken: string; // e.g. fjb_table_01_token
  location: 'Indoor Main Dining' | 'Patio Garden' | 'Bar Counter' | 'VIP Lounge';
  status: 'Occupied' | 'Available' | 'Reserved' | 'Active' | 'Disabled';
  activeOrderId?: string;
  scansToday: number;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number; // e.g. 20 for 20% or 5.00 for $5 off
  usageCount: number;
  maxUses: number;
  expiryDate: string;
  isActive: boolean;
}

export interface CustomerReview {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
  tableNumber?: string;
  isFeatured: boolean;
  status: 'Approved' | 'Pending' | 'Flagged';
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatar: string;
  tier: 'VIP Black' | 'Gold Member' | 'Standard';
  totalSpent: number;
  totalOrders: number;
  joinDate: string;
  subscriptionStatus: 'Active' | 'Paused' | 'None';
  subscriptionPlan?: string;
  phone?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
  avatar: string;
}

export interface HomepageConfig {
  heroHeadline: string;
  heroSubtitle: string;
  heroCtaText: string;
  heroCtaLink: string;
  heroMediaUrl: string;
  isPublished: boolean;
  lastUpdated: string;
  sectionOrdering: string[];
  sectionVisibility: Record<string, boolean>;
  testimonials: Testimonial[];
}

export interface MediaAsset {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'video' | '3d';
  size: string;
  dimensions: string;
  uploadedAt: string;
  category: 'Products' | 'Hero' | 'Studio' | 'Banners';
}

export interface AuditLog {
  id: string;
  user: string;
  userAvatar: string;
  action: string;
  details: string;
  timestamp: string;
  badgeColor?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Catalog Manager' | 'Fulfillment Lead' | 'Support Specialist';
  status: 'Active' | 'Offline' | 'On Leave';
  avatar: string;
  lastActive: string;
}


