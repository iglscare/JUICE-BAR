import { Product } from '../types';

export const PRODUCTS_DATA: Product[] = [
  {
    id: 'crushed-pineapple-sriracha',
    name: 'Pineapple Sriracha Elixir',
    subtext: 'Cold-pressed golden pineapple, organic sriracha spice & ginger heat.',
    category: 'elixir',
    price: 12.00,
    rating: 4.9,
    reviewsCount: 142,
    badge: 'BEST SELLER',
    specs: {
      protein: '20g Clean Whey',
      caffeine: '100mg Natural Energy',
      calories: 120,
      sugar: '0g Added',
      volume: '16 fl oz (473ml)'
    },
    ingredients: [
      'Fresh Golden Pineapple', 'Habanero Peppers', 'Organic Tomato Puree',
      'Sriracha Spice Blend', 'Organic Apple Cider Vinegar', 'Monk Fruit Extract'
    ],
    nutrition: {
      potassium: '245mg',
      calcium: '500mg',
      vitaminA: '176mcg',
      vitaminD: '5mcg',
      iron: '1mg'
    },
    pairing: 'Post-Workout, Cleanse Fuel, Energy Kick',
    image: '🍍 🌶️ ⚡',
    imageUrl: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },
  {
    id: 'crushed-habanero-garlic',
    name: 'Habanero Ginger Nitro',
    subtext: 'Cold-pressed green apples, habanero, roasted ginger & lemon.',
    category: 'elixir',
    price: 12.00,
    rating: 5.0,
    reviewsCount: 198,
    badge: 'CHEF FAVORITE',
    specs: {
      protein: '20g Clean Whey',
      caffeine: '120mg Natural Energy',
      calories: 110,
      sugar: '0g Added',
      volume: '16 fl oz (473ml)'
    },
    ingredients: [
      'Fresh Habanero Peppers', 'Roasted Garlic & Ginger', 'Green Apple Puree',
      'Smoked Paprika', 'Cayenne Pepper', 'Pink Himalayan Salt'
    ],
    nutrition: {
      potassium: '280mg',
      calcium: '480mg',
      vitaminA: '190mcg',
      vitaminD: '5mcg',
      iron: '1.2mg'
    },
    pairing: 'Pre-Workout Ignition, Metabolism Boost',
    image: '🌶️ 🧄 🔥',
    imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },
  {
    id: 'crushed-cherry-garlic',
    name: 'Dark Cherry Adaptogen',
    subtext: 'Tart cherries, roasted garlic, aged balsamic & ashwagandha.',
    category: 'elixir',
    price: 14.00,
    rating: 4.8,
    reviewsCount: 116,
    badge: 'AWARD WINNER',
    specs: {
      protein: '20g Clean Whey',
      caffeine: '90mg Natural Energy',
      calories: 125,
      sugar: '0g Added',
      volume: '16 fl oz (473ml)'
    },
    ingredients: [
      'Dark Sweet Cherries', 'Roasted Garlic Cloves', 'Organic Tomato',
      'Aged Balsamic Vinegar', 'Ashwagandha Extract', 'Sea Salt'
    ],
    nutrition: {
      potassium: '260mg',
      calcium: '510mg',
      vitaminA: '165mcg',
      vitaminD: '5mcg',
      iron: '1.1mg'
    },
    pairing: 'Nighttime Muscle Recovery, Deep Sleep',
    image: '🍒 🧄 🍷',
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },
  {
    id: 'max-chocolate-milkshake',
    name: 'Max Cacao Protein Shake',
    subtext: 'Rich Dutch Cacao, 25g grass-fed whey & organic espresso.',
    category: 'shake',
    price: 14.00,
    rating: 4.9,
    reviewsCount: 230,
    badge: 'FAN FAVORITE',
    specs: {
      protein: '25g Grass-Fed Whey',
      caffeine: '130mg Organic Espresso',
      calories: 140,
      sugar: '0g Added',
      volume: '16 fl oz (473ml)'
    },
    ingredients: [
      'Lactose-Free Ultra-Filtered Milk', 'Dutch Process Cacao', 'Grass-Fed Whey Isolate',
      'Organic Coffee Extract', 'Monk Fruit', 'Sea Salt'
    ],
    nutrition: {
      potassium: '310mg',
      calcium: '650mg',
      vitaminA: '200mcg',
      vitaminD: '6mcg',
      iron: '1.8mg'
    },
    pairing: 'Post-Workout Power, Mid-day Energy Boost',
    image: '🍫 🥛 ⚡',
    imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },
  {
    id: 'strawberry-milk-shake',
    name: 'Wild Strawberry Matcha',
    subtext: 'Real farm strawberry, ceremonial matcha & clean whey protein.',
    category: 'shake',
    price: 13.00,
    rating: 4.9,
    reviewsCount: 174,
    badge: 'TRENDING',
    specs: {
      protein: '20g Clean Whey',
      caffeine: '100mg Green Tea Extract',
      calories: 125,
      sugar: '0g Added',
      volume: '16 fl oz (473ml)'
    },
    ingredients: [
      'Ripe Farm Strawberries', 'Ceremonial Grade Matcha', 'Lactose-Free Milk',
      'Whey Protein Isolate', 'Organic Vanilla Bean', 'Pink Himalayan Salt'
    ],
    nutrition: {
      potassium: '250mg',
      calcium: '520mg',
      vitaminA: '180mcg',
      vitaminD: '5mcg',
      iron: '1.0mg'
    },
    pairing: 'Morning Cardio Run, Pre-workout Warmup',
    image: '🍓 🥛 ✨',
    imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },
  {
    id: 'vanilla-milkshake-elixir',
    name: 'Madagascar Vanilla Recover',
    subtext: 'Madagascar vanilla pod, MCT oil & sea minerals for lean muscle.',
    category: 'shake',
    price: 13.00,
    rating: 4.8,
    reviewsCount: 155,
    badge: 'NEW',
    specs: {
      protein: '22g Clean Whey',
      caffeine: '100mg Natural Energy',
      calories: 130,
      sugar: '0g Added',
      volume: '16 fl oz (473ml)'
    },
    ingredients: [
      'Madagascar Vanilla Pods', 'Filtered Milk (Lactose Free)', 'Whey Isolate',
      'MCT Oil', 'Natural Sea Minerals'
    ],
    nutrition: {
      potassium: '240mg',
      calcium: '540mg',
      vitaminA: '170mcg',
      vitaminD: '5mcg',
      iron: '0.9mg'
    },
    pairing: 'Post-Lift Recovery, Daily Protein Fuel',
    image: '🍦 🥛 ⚡',
    imageUrl: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },
  {
    id: 'deep-green-chlorophyll',
    name: 'Deep Green Chlorophyll Cleanse',
    subtext: 'Kale, spinach, cucumber, green apple, organic spirulina & ginger.',
    category: 'cleanse',
    price: 13.50,
    rating: 4.9,
    reviewsCount: 168,
    badge: 'POPULAR CLEANSE',
    specs: {
      protein: '6g Plant Amino',
      caffeine: '0mg Clean Energy',
      calories: 95,
      sugar: '0g Added',
      volume: '16 fl oz (473ml)'
    },
    ingredients: [
      'Organic Tuscan Kale', 'Baby Spinach', 'Crisp Cucumber',
      'Green Apple', 'Spirulina Extract', 'Cold-Pressed Lemon'
    ],
    nutrition: {
      potassium: '380mg',
      calcium: '180mg',
      vitaminA: '320mcg',
      vitaminD: '0mcg',
      iron: '2.4mg'
    },
    pairing: 'Morning Reset, Cellular Alkalizer, Detox Day',
    image: '🥬 🍏 💧',
    imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },
  {
    id: 'citrus-charcoal-detox',
    name: 'Activated Charcoal Citrus Detox',
    subtext: 'Cold-pressed lemon, coconut activated charcoal & raw agave.',
    category: 'cleanse',
    price: 13.00,
    rating: 4.8,
    reviewsCount: 140,
    badge: 'DETOX HERO',
    specs: {
      protein: '2g Plant Extract',
      caffeine: '0mg Clean Energy',
      calories: 85,
      sugar: '0g Added',
      volume: '16 fl oz (473ml)'
    },
    ingredients: [
      'Activated Coconut Charcoal', 'Sicilian Lemon Juice', 'Filtered Alkaline Water',
      'Organic Agave Nectar', 'Himalayan Pink Rock Salt'
    ],
    nutrition: {
      potassium: '190mg',
      calcium: '90mg',
      vitaminA: '80mcg',
      vitaminD: '0mcg',
      iron: '0.8mg'
    },
    pairing: 'Weekend Flush, Digestive Harmony, Post-Cheat Meal',
    image: '🖤 🍋 ⚡',
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },
  {
    id: 'ginger-cayenne-fire-shot',
    name: 'Ginger Cayenne Fire Shot',
    subtext: 'Fresh root ginger, cayenne pepper, oregano oil & Meyer lemon.',
    category: 'shot',
    price: 6.50,
    rating: 5.0,
    reviewsCount: 310,
    badge: 'IMMUNITY #1',
    specs: {
      protein: '1g Botanical',
      caffeine: '0mg Clean Energy',
      calories: 35,
      sugar: '0g Added',
      volume: '2 fl oz (60ml)'
    },
    ingredients: [
      'Raw Peruvian Ginger Root', 'Cayenne Pepper Extract', 'Oil of Oregano',
      'Fresh Squeezed Meyer Lemon', 'Black Pepper Extract (Piperine)'
    ],
    nutrition: {
      potassium: '120mg',
      calcium: '40mg',
      vitaminA: '95mcg',
      vitaminD: '0mcg',
      iron: '0.5mg'
    },
    pairing: 'Instant Immunity Armor, Sinus Cleanser, Pre-Cardio',
    image: '🧄 🌶️ ⚡',
    imageUrl: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },
  {
    id: 'turmeric-gold-nitro-shot',
    name: 'Raw Turmeric Gold Nitro Shot',
    subtext: 'Cold-extracted golden turmeric root, black pepper & coconut oil.',
    category: 'shot',
    price: 6.50,
    rating: 4.9,
    reviewsCount: 225,
    badge: 'ANTI-INFLAMMATORY',
    specs: {
      protein: '1g Botanical',
      caffeine: '0mg Clean Energy',
      calories: 40,
      sugar: '0g Added',
      volume: '2 fl oz (60ml)'
    },
    ingredients: [
      'Fresh Hawaiian Turmeric Root', 'Cold-Pressed Orange Juice', 'Fractionated Coconut MCT',
      'Black Peppercorn Infusion', 'Raw Honey Trace'
    ],
    nutrition: {
      potassium: '140mg',
      calcium: '60mg',
      vitaminA: '110mcg',
      vitaminD: '0mcg',
      iron: '0.9mg'
    },
    pairing: 'Joint Health, Muscle Soreness Relief, Daily Shield',
    image: '✨ 🍊 🛡️',
    imageUrl: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&w=800&q=80',
    inStock: true
  }
];
