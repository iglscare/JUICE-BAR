import {
  Order,
  Customer,
  HomepageConfig,
  MediaAsset,
  AuditLog,
  StaffMember,
  QRTable,
  Coupon,
  CustomerReview,
} from '../types';

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-9821',
    tableNumber: 'Table #04',
    customerName: 'Marcus Anderson',
    customerEmail: 'marcus@datastorage.io',
    items: [
      { productName: 'Pineapple Sriracha Elixir', quantity: 2, price: 8.99, notes: 'Extra habanero kick' },
      { productName: 'Max Cacao Protein Shake', quantity: 2, price: 9.99 },
    ],
    totalAmount: 37.96,
    status: 'Received',
    priority: 'RUSH',
    elapsedMinutes: 3,
    date: '2026-07-31',
    time: '10:42 AM',
    paymentMethod: 'Apple Pay (QR Scanned)'
  },
  {
    id: 'ORD-9820',
    tableNumber: 'VIP Booth #2',
    customerName: 'Alex Wu',
    customerEmail: 'alex@nexgate.co',
    items: [
      { productName: 'Wild Strawberry Matcha', quantity: 4, price: 8.99 }
    ],
    totalAmount: 35.96,
    status: 'Accepted',
    priority: 'VIP',
    elapsedMinutes: 6,
    date: '2026-07-31',
    time: '10:39 AM',
    paymentMethod: 'Credit Card (QR Scanned)'
  },
  {
    id: 'ORD-9819',
    tableNumber: 'Table #12',
    customerName: 'Rachel Foster',
    customerEmail: 'rachel@nexuslabs.ai',
    items: [
      { productName: 'Dark Cherry Adaptogen', quantity: 2, price: 9.99 },
      { productName: 'Habanero Ginger Nitro', quantity: 2, price: 8.99 },
    ],
    totalAmount: 37.96,
    status: 'Preparing',
    priority: 'Standard',
    elapsedMinutes: 8,
    date: '2026-07-31',
    time: '10:35 AM',
    paymentMethod: 'Google Pay (QR Scanned)'
  },
  {
    id: 'ORD-9818',
    tableNumber: 'Bar Counter #1',
    customerName: 'David Vance',
    customerEmail: 'david.vance@studio.com',
    items: [
      { productName: '3-Day Cleanse Pack', quantity: 1, price: 89.09 },
    ],
    totalAmount: 89.09,
    status: 'Ready for Pickup',
    priority: 'VIP',
    elapsedMinutes: 12,
    date: '2026-07-31',
    time: '10:30 AM',
    paymentMethod: 'Credit Card (**** 8812)'
  },
  {
    id: 'ORD-9817',
    tableNumber: 'Patio Table #3',
    customerName: 'Sophia Thorne',
    customerEmail: 'sophia@velox.design',
    items: [
      { productName: 'Green Detox Smoothie', quantity: 3, price: 7.99 }
    ],
    totalAmount: 23.97,
    status: 'Completed',
    priority: 'Standard',
    elapsedMinutes: 20,
    date: '2026-07-31',
    time: '10:22 AM',
    paymentMethod: 'Apple Pay (QR Scanned)'
  }
];

export const INITIAL_QR_TABLES: QRTable[] = [
  {
    id: 'tbl-1',
    tableNumber: 'Table 1',
    slug: 'table/1',
    qrUrl: 'https://fitnessjuicebar.com/table/1',
    qrToken: 'fjb_qr_table_1_token_x92',
    location: 'Indoor Main Dining',
    status: 'Active',
    activeOrderId: 'ORD-9821',
    scansToday: 18,
  },
  {
    id: 'tbl-2',
    tableNumber: 'Table 2',
    slug: 'table/2',
    qrUrl: 'https://fitnessjuicebar.com/table/2',
    qrToken: 'fjb_qr_table_2_token_y41',
    location: 'Indoor Main Dining',
    status: 'Active',
    scansToday: 12,
  },
  {
    id: 'tbl-3',
    tableNumber: 'Table 3',
    slug: 'table/3',
    qrUrl: 'https://fitnessjuicebar.com/table/3',
    qrToken: 'fjb_qr_table_3_token',
    location: 'VIP Lounge',
    status: 'Occupied',
    activeOrderId: 'ORD-9820',
    scansToday: 24,
  },
  {
    id: 'tbl-4',
    tableNumber: 'Table 4',
    slug: 'table/4',
    qrUrl: 'https://fitnessjuicebar.com/table/4',
    qrToken: 'fjb_qr_table_4_token_z11',
    location: 'Indoor Main Dining',
    status: 'Active',
    activeOrderId: 'ORD-9821',
    scansToday: 15,
  },
  {
    id: 'tbl-5',
    tableNumber: 'Table 5',
    slug: 'table/5',
    qrUrl: 'https://fitnessjuicebar.com/table/5',
    qrToken: 'fjb_qr_table_5_token',
    location: 'Patio Garden',
    status: 'Active',
    scansToday: 9,
  },
  {
    id: 'tbl-6',
    tableNumber: 'Table 6',
    slug: 'table/6',
    qrUrl: 'https://fitnessjuicebar.com/table/6',
    qrToken: 'fjb_qr_table_6_token',
    location: 'Bar Counter',
    status: 'Occupied',
    activeOrderId: 'ORD-9818',
    scansToday: 31,
  },
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'c-1',
    code: 'SUMMER20',
    discountType: 'percentage',
    discountValue: 20,
    usageCount: 142,
    maxUses: 500,
    expiryDate: '2026-08-31',
    isActive: true,
  },
  {
    id: 'c-2',
    code: 'VIPFITNESS',
    discountType: 'fixed',
    discountValue: 5.00,
    usageCount: 89,
    maxUses: 200,
    expiryDate: '2026-09-15',
    isActive: true,
  },
  {
    id: 'c-3',
    code: 'CLEANSE50',
    discountType: 'percentage',
    discountValue: 15,
    usageCount: 45,
    maxUses: 100,
    expiryDate: '2026-08-15',
    isActive: false,
  },
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Marcus Anderson',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    comment: 'Scanned the QR code at Table #04 and received our fresh cold-pressed Pineapple Sriracha in under 6 minutes. World-class experience!',
    date: '2026-07-31',
    tableNumber: 'Table #04',
    isFeatured: true,
    status: 'Approved',
  },
  {
    id: 'rev-2',
    author: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    comment: 'The QR ordering flow is super slick. Great adaptogen shots right after morning workout.',
    date: '2026-07-30',
    tableNumber: 'VIP Booth #1',
    isFeatured: true,
    status: 'Approved',
  },
  {
    id: 'rev-3',
    author: 'Alex Wu',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    comment: 'Wild Strawberry Matcha is unmatched. Order status updates directly on my phone in real time.',
    date: '2026-07-29',
    tableNumber: 'Bar Counter #1',
    isFeatured: true,
    status: 'Approved',
  },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'CUST-101',
    name: 'Marcus Anderson',
    email: 'marcus@datastorage.io',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    tier: 'VIP Black',
    totalSpent: 2450.00,
    totalOrders: 18,
    joinDate: '2025-11-12',
    subscriptionStatus: 'Active',
    subscriptionPlan: 'Weekly Cold-Pressed Pack (12 Bottles)',
    phone: '+1 (415) 890-1234'
  },
  {
    id: 'CUST-102',
    name: 'Alex Wu',
    email: 'alex@nexgate.co',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    tier: 'Gold Member',
    totalSpent: 1280.50,
    totalOrders: 11,
    joinDate: '2026-01-05',
    subscriptionStatus: 'Active',
    subscriptionPlan: 'Bi-Weekly Adaptogen Energy Box',
    phone: '+1 (415) 765-4321'
  },
  {
    id: 'CUST-103',
    name: 'Rachel Foster',
    email: 'rachel@nexuslabs.ai',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    tier: 'VIP Black',
    totalSpent: 3120.00,
    totalOrders: 24,
    joinDate: '2025-08-20',
    subscriptionStatus: 'Paused',
    subscriptionPlan: 'Monthly 3-Day Cleanse Subscription',
    phone: '+1 (415) 654-9870'
  },
  {
    id: 'CUST-104',
    name: 'David Vance',
    email: 'david.vance@studio.com',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    tier: 'Standard',
    totalSpent: 420.00,
    totalOrders: 4,
    joinDate: '2026-04-14',
    subscriptionStatus: 'None',
    phone: '+1 (415) 543-2109'
  }
];

export const INITIAL_HOMEPAGE_CONFIG: HomepageConfig = {
  heroHeadline: 'CRAFTED FOR PEAK ATHLETIC RECOVERY',
  heroSubtitle: 'Raw, organic cold-pressed juices, functional adaptogens, and macro nutrition elixirs bottled fresh daily in our San Francisco studio.',
  heroCtaText: 'EXPLORE ELIXIRS',
  heroCtaLink: '#catalog',
  heroMediaUrl: '/buckssauce.mp4',
  isPublished: true,
  lastUpdated: '2026-07-31 18:24:00',
  sectionOrdering: [
    'hero',
    'marquee',
    'catalog',
    'design_studio',
    'pricing',
    'testimonials',
    'projects',
    'partners'
  ],
  sectionVisibility: {
    hero: true,
    marquee: true,
    catalog: true,
    design_studio: true,
    pricing: true,
    testimonials: true,
    projects: true,
    partners: true
  },
  testimonials: [
    {
      id: 't-1',
      quote: 'Fitness Juice Bar replaced my entire post-workout supplement stack. Pure raw ingredients and unbelievable taste.',
      author: 'Elena Rostova',
      role: 'Olympic Triathlete',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 't-2',
      quote: 'The Pineapple Sriracha Elixir gives me a clean focus and metabolic boost without any synthetic energy crash.',
      author: 'Marcus Vance',
      role: 'CrossFit Games Finalist',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    }
  ]
};

export const INITIAL_MEDIA_ASSETS: MediaAsset[] = [
  {
    id: 'media-1',
    name: 'cold_press_elixir.png',
    url: '/cold_press_elixir.png',
    type: 'image',
    size: '1.4 MB',
    dimensions: '1200x1200',
    uploadedAt: '2026-07-28',
    category: 'Products'
  },
  {
    id: 'media-2',
    name: 'macro_nutrition_elixir.png',
    url: '/macro_nutrition_elixir.png',
    type: 'image',
    size: '1.8 MB',
    dimensions: '1200x1200',
    uploadedAt: '2026-07-28',
    category: 'Products'
  },
  {
    id: 'media-3',
    name: 'amber_glass_bottling.png',
    url: '/amber_glass_bottling.png',
    type: 'image',
    size: '2.1 MB',
    dimensions: '1600x1200',
    uploadedAt: '2026-07-29',
    category: 'Studio'
  },
  {
    id: 'media-4',
    name: 'buckssauce.mp4',
    url: '/buckssauce.mp4',
    type: 'video',
    size: '45.2 MB',
    dimensions: '1920x1080',
    uploadedAt: '2026-07-25',
    category: 'Hero'
  },
  {
    id: 'media-5',
    name: 'spylt copy.mp4',
    url: '/spylt copy.mp4',
    type: 'video',
    size: '97.2 MB',
    dimensions: '1920x1080',
    uploadedAt: '2026-07-26',
    category: 'Hero'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    user: 'Viktor Oddy',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    action: 'Price Updated',
    details: 'Updated price for Pineapple Sriracha Elixir to $8.99',
    timestamp: '10 mins ago',
    badgeColor: 'bg-emerald-100 text-emerald-800'
  },
  {
    id: 'log-2',
    user: 'Sarah Jenkins',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
    action: 'Order Fulfilled',
    details: 'Order #ORD-9818 marked as Completed',
    timestamp: '45 mins ago',
    badgeColor: 'bg-blue-100 text-blue-800'
  },
  {
    id: 'log-3',
    user: 'Viktor Oddy',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    action: 'Hero Section Updated',
    details: 'Published new hero headline and media background',
    timestamp: '2 hours ago',
    badgeColor: 'bg-purple-100 text-purple-800'
  },
  {
    id: 'log-4',
    user: 'Markus Cole',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    action: 'Stock Restocked',
    details: 'Restocked 120 units of Green Detox Smoothie',
    timestamp: '4 hours ago',
    badgeColor: 'bg-amber-100 text-amber-800'
  }
];

export const INITIAL_STAFF_MEMBERS: StaffMember[] = [
  {
    id: 'staff-1',
    name: 'Viktor Oddy',
    email: 'viktor@fitnessjuicebar.com',
    role: 'Super Admin',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    lastActive: 'Just now'
  },
  {
    id: 'staff-2',
    name: 'Sarah Jenkins',
    email: 'sarah.j@fitnessjuicebar.com',
    role: 'Fulfillment Lead',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
    lastActive: '12 mins ago'
  },
  {
    id: 'staff-3',
    name: 'Markus Cole',
    email: 'markus@fitnessjuicebar.com',
    role: 'Catalog Manager',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    lastActive: '1 hour ago'
  }
];
