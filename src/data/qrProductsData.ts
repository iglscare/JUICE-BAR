export interface QRProduct {
  id: string;
  name: string;
  category: 'cold-pressed' | 'protein' | 'smoothies' | 'detox' | 'bowls' | 'combos' | 'snacks' | 'seasonal';
  price: number;
  calories: number;
  protein: number;
  imageUrl: string;
  description: string;
  badge?: string;
  volume?: string;
}

export const QR_CATEGORIES = [
  { id: 'cold-pressed', name: 'Cold Pressed', icon: '🧪' },
  { id: 'protein', name: 'Protein', icon: '⚡' },
  { id: 'smoothies', name: 'Smoothies', icon: '🥭' },
  { id: 'detox', name: 'Detox', icon: '🌱' },
  { id: 'bowls', name: 'Bowls', icon: '🥣' },
  { id: 'combos', name: 'Combos', icon: '📦' },
  { id: 'snacks', name: 'Snacks', icon: '🥜' },
  { id: 'seasonal', name: 'Seasonal', icon: '🔥' },
];

export const QR_PRODUCTS: QRProduct[] = [
  // COLD PRESSED
  {
    id: 'cp-1',
    name: 'Green Supreme Elixir',
    category: 'cold-pressed',
    price: 249,
    calories: 120,
    protein: 4,
    volume: '350 ml',
    badge: 'Best Seller',
    imageUrl: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b7?auto=format&fit=crop&w=600&q=80',
    description: 'Cold-pressed organic kale, green apple, cucumber, celery, ginger, and wild lemon. Zero added sugar.',
  },
  {
    id: 'cp-2',
    name: 'Citrus Immune Glow',
    category: 'cold-pressed',
    price: 229,
    calories: 145,
    protein: 3,
    volume: '350 ml',
    badge: '100% Organic',
    imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
    description: 'Micro-batched Nagpur oranges, turmeric root, carrot, sea buckthorn, and fresh black pepper.',
  },
  {
    id: 'cp-3',
    name: 'Ruby Beet Recovery',
    category: 'cold-pressed',
    price: 239,
    calories: 130,
    protein: 5,
    volume: '350 ml',
    badge: 'Pre-Workout Fuel',
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
    description: 'Raw organic beetroot, pomegranate, mint, Amla, and Himalayan pink salt to boost nitric oxide.',
  },

  // PROTEIN
  {
    id: 'pr-1',
    name: 'Monster Whey Hydrator',
    category: 'protein',
    price: 349,
    calories: 280,
    protein: 32,
    volume: '500 ml',
    badge: '32g Protein',
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    description: 'Isolate whey protein, coconut water, electrolyte minerals, dark cocoa, and zero-calorie monk fruit.',
  },
  {
    id: 'pr-2',
    name: 'Vegan Pea & Plant Charge',
    category: 'protein',
    price: 329,
    calories: 260,
    protein: 28,
    volume: '500 ml',
    badge: 'Plant-Based',
    imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80',
    description: 'Sprouted pea protein, organic almond milk, raw peanut butter, Ceylon cinnamon, and chia seeds.',
  },

  // SMOOTHIES
  {
    id: 'sm-1',
    name: 'Alphonso Mango Power Surge',
    category: 'smoothies',
    price: 279,
    calories: 220,
    protein: 12,
    volume: '400 ml',
    badge: 'Chef Choice',
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
    description: 'Pure Ratnagiri Alphonso mango, Greek yogurt, cardamom, and organic honey blend.',
  },
  {
    id: 'sm-2',
    name: 'Wild Berry Antioxidant Rush',
    category: 'smoothies',
    price: 299,
    calories: 195,
    protein: 10,
    volume: '400 ml',
    badge: 'Superfood',
    imageUrl: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&w=600&q=80',
    description: 'Blueberries, raspberries, strawberries, chia seed gel, and fresh coconut water.',
  },

  // DETOX
  {
    id: 'dt-1',
    name: 'Charcoal Cellular Flush',
    category: 'detox',
    price: 259,
    calories: 85,
    protein: 2,
    volume: '350 ml',
    badge: 'Deep Cleanse',
    imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
    description: 'Activated coconut charcoal, alkaline water, key lime, agave, and cayenne pepper.',
  },
  {
    id: 'dt-2',
    name: 'Celery Pure Hydrator',
    category: 'detox',
    price: 219,
    calories: 60,
    protein: 3,
    volume: '350 ml',
    badge: '100% Celery',
    imageUrl: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=600&q=80',
    description: 'Single-ingredient 100% cold-pressed organic celery. Restores gut lining and lowers inflammation.',
  },

  // BOWLS
  {
    id: 'bw-1',
    name: 'Amazonian Acai Energy Bowl',
    category: 'bowls',
    price: 399,
    calories: 340,
    protein: 16,
    badge: 'Top Rated',
    imageUrl: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=600&q=80',
    description: 'Organic acai berry blend topped with almond butter, toasted coconut, kiwi, chia, and cacao nibs.',
  },

  // COMBOS
  {
    id: 'cb-1',
    name: 'Athlete Daily Performance Stack',
    category: 'combos',
    price: 549,
    calories: 420,
    protein: 36,
    badge: 'Value Pack',
    imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
    description: '1x Green Supreme Elixir + 1x Monster Whey Hydrator (Save 15%).',
  },

  // SNACKS
  {
    id: 'sn-1',
    name: 'Raw Cacao Protein Energy Balls',
    category: 'snacks',
    price: 179,
    calories: 210,
    protein: 14,
    badge: 'Zero Sugar',
    imageUrl: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80',
    description: 'Handcrafted with Medjool dates, almonds, raw cacao, isolate whey, and sea salt (3 pieces).',
  },

  // SEASONAL
  {
    id: 'ss-1',
    name: 'Spiced Golden Turmeric Milk',
    category: 'seasonal',
    price: 229,
    calories: 160,
    protein: 8,
    volume: '300 ml',
    badge: 'Limited Edition',
    imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80',
    description: 'Fresh Lakadong turmeric, almond milk, black pepper, ashwagandha, and star anise.',
  },
];
