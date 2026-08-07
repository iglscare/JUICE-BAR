/**
 * Supabase SQL Schema Generator for Fitness Juice Bar
 * Run this SQL in your Supabase Project SQL Editor to create all tables with RLS and Seed Data
 */

export const SUPABASE_SQL_SCHEMA = `-- Fitness Juice Bar Supabase Schema & Initial Seed Data
-- Copy and paste this script into your Supabase SQL Editor (https://app.supabase.com -> SQL Editor)

-- 1. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  subtext TEXT,
  category TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  rating NUMERIC(3, 2) DEFAULT 5.0,
  reviews_count INTEGER DEFAULT 0,
  badge TEXT,
  specs JSONB,
  ingredients JSONB,
  nutrition JSONB,
  pairing TEXT,
  image TEXT NOT NULL,
  in_stock BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  seo_title TEXT,
  seo_description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. ORDERS TABLE
CREATE TABLE IF NOT EXISTS public.orders (
  id TEXT PRIMARY KEY,
  table_number TEXT,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  items JSONB NOT NULL,
  total_amount NUMERIC(10, 2) NOT NULL,
  status TEXT DEFAULT 'Received',
  priority TEXT DEFAULT 'Standard',
  elapsed_minutes INTEGER DEFAULT 0,
  date TEXT,
  time TEXT,
  payment_method TEXT,
  shipping_address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. QR TABLES TABLE
CREATE TABLE IF NOT EXISTS public.qr_tables (
  id TEXT PRIMARY KEY,
  table_number TEXT NOT NULL,
  slug TEXT NOT NULL,
  qr_url TEXT NOT NULL,
  qr_token TEXT NOT NULL,
  location TEXT DEFAULT 'Indoor Main Dining',
  status TEXT DEFAULT 'Active',
  active_order_id TEXT,
  scans_today INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. COUPONS TABLE
CREATE TABLE IF NOT EXISTS public.coupons (
  id TEXT PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  discount_type TEXT NOT NULL,
  discount_value NUMERIC(10, 2) NOT NULL,
  usage_count INTEGER DEFAULT 0,
  max_uses INTEGER DEFAULT 100,
  expiry_date TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. CUSTOMER REVIEWS TABLE
CREATE TABLE IF NOT EXISTS public.customer_reviews (
  id TEXT PRIMARY KEY,
  author TEXT NOT NULL,
  avatar TEXT,
  rating INTEGER DEFAULT 5,
  comment TEXT NOT NULL,
  date TEXT,
  table_number TEXT,
  is_featured BOOLEAN DEFAULT false,
  status TEXT DEFAULT 'Approved',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. CUSTOMERS TABLE
CREATE TABLE IF NOT EXISTS public.customers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  avatar TEXT,
  tier TEXT DEFAULT 'Standard',
  total_spent NUMERIC(10, 2) DEFAULT 0.00,
  total_orders INTEGER DEFAULT 0,
  join_date TEXT,
  subscription_status TEXT DEFAULT 'None',
  subscription_plan TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. HOMEPAGE CONFIG TABLE
CREATE TABLE IF NOT EXISTS public.homepage_config (
  id TEXT PRIMARY KEY DEFAULT 'main_config',
  hero_headline TEXT,
  hero_subtitle TEXT,
  hero_cta_text TEXT,
  hero_cta_link TEXT,
  hero_media_url TEXT,
  is_published BOOLEAN DEFAULT true,
  last_updated TEXT,
  section_ordering JSONB,
  section_visibility JSONB,
  testimonials JSONB,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. MEDIA ASSETS TABLE
CREATE TABLE IF NOT EXISTS public.media_assets (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  type TEXT DEFAULT 'image',
  size TEXT,
  dimensions TEXT,
  uploaded_at TEXT,
  category TEXT DEFAULT 'Products',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. AUDIT LOGS TABLE
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id TEXT PRIMARY KEY,
  user_name TEXT NOT NULL,
  user_avatar TEXT,
  action TEXT NOT NULL,
  details TEXT NOT NULL,
  timestamp TEXT NOT NULL,
  badge_color TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. STAFF MEMBERS TABLE
CREATE TABLE IF NOT EXISTS public.staff_members (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL,
  status TEXT DEFAULT 'Active',
  avatar TEXT,
  last_active TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ENABLE ROW LEVEL SECURITY (RLS) & PUBLIC READ/WRITE POLICIES FOR DEMO SETUP
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.qr_tables ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customer_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.homepage_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staff_members ENABLE ROW LEVEL SECURITY;

-- Create Policies allowing public access (Read/Write) for API integration
DO $$
BEGIN
  -- Products
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public products policy') THEN
    CREATE POLICY "Public products policy" ON public.products FOR ALL USING (true) WITH CHECK (true);
  END IF;
  -- Orders
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public orders policy') THEN
    CREATE POLICY "Public orders policy" ON public.orders FOR ALL USING (true) WITH CHECK (true);
  END IF;
  -- QR Tables
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public qr_tables policy') THEN
    CREATE POLICY "Public qr_tables policy" ON public.qr_tables FOR ALL USING (true) WITH CHECK (true);
  END IF;
  -- Coupons
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public coupons policy') THEN
    CREATE POLICY "Public coupons policy" ON public.coupons FOR ALL USING (true) WITH CHECK (true);
  END IF;
  -- Customer Reviews
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public reviews policy') THEN
    CREATE POLICY "Public reviews policy" ON public.customer_reviews FOR ALL USING (true) WITH CHECK (true);
  END IF;
  -- Customers
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public customers policy') THEN
    CREATE POLICY "Public customers policy" ON public.customers FOR ALL USING (true) WITH CHECK (true);
  END IF;
  -- Staff Members
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Public staff_members policy') THEN
    CREATE POLICY "Public staff_members policy" ON public.staff_members FOR ALL USING (true) WITH CHECK (true);
  END IF;
END $$;

-- INITIAL SEED DATA FOR PRODUCTS
INSERT INTO public.products (id, name, subtext, category, price, rating, reviews_count, badge, specs, ingredients, nutrition, pairing, image, in_stock, featured, seo_title, seo_description)
VALUES 
(
  'p-01',
  'Pineapple Sriracha Elixir',
  'Metabolism boost with cold-pressed pineapple, organic habanero & raw agave nectar.',
  'elixir',
  8.99,
  4.9,
  128,
  'BESTSELLER',
  '{"protein": "1.2g", "caffeine": "0mg", "calories": 140, "sugar": "18g", "volume": "350ml"}',
  '["Cold-Pressed Pineapple", "Raw Ginger", "Habanero Pepper", "Lemon Juice", "Organic Agave"]',
  '{"potassium": "280mg", "calcium": "20mg", "vitaminA": "15%", "vitaminD": "0%", "iron": "4%"}',
  'Pairs exceptionally with post-workout protein bowls & spicy clean meals.',
  'https://images.unsplash.com/photo-1622597467836-f3285f2131b7?auto=format&fit=crop&w=800&q=80',
  true,
  true,
  'Pineapple Sriracha Elixir | Organic Metabolism Booster',
  'Elevate your energy with cold-pressed pineapple and spicy organic habanero.'
),
(
  'p-02',
  'Max Cacao Protein Shake',
  '30g plant protein, raw ceremonial cacao, macadamia milk & creatine monohydrate.',
  'shake',
  9.99,
  4.8,
  94,
  'PROTEIN BOOST',
  '{"protein": "30.0g", "caffeine": "15mg", "calories": 320, "sugar": "6g", "volume": "500ml"}',
  '["Organic Cacao", "Pea Protein Isolate", "Macadamia Milk", "MCT Oil", "Creatine Monohydrate"]',
  '{"potassium": "450mg", "calcium": "120mg", "vitaminA": "8%", "vitaminD": "10%", "iron": "25%"}',
  'Best consumed within 45 mins post-intense strength training.',
  'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80',
  true,
  true,
  'Max Cacao Protein Shake | 30g Plant Protein',
  'Fuel muscle recovery with raw cacao and pea protein isolate.'
),
(
  'p-03',
  'Wild Strawberry Matcha',
  'Ceremonial Grade Uji Matcha layered over cold-pressed wild strawberry reduction & oat milk.',
  'elixir',
  8.49,
  4.95,
  210,
  'TRENDING',
  '{"protein": "2.5g", "caffeine": "70mg", "calories": 160, "sugar": "12g", "volume": "400ml"}',
  '["Ceremonial Uji Matcha", "Wild Strawberry Puree", "Creamy Oat Milk", "Pure Vanilla Bean"]',
  '{"potassium": "310mg", "calcium": "180mg", "vitaminA": "20%", "vitaminD": "15%", "iron": "10%"}',
  'Ideal for sustained morning focus without coffee jitters.',
  'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&w=800&q=80',
  true,
  true,
  'Wild Strawberry Matcha | Uji Ceremonial Grade',
  'Smooth energy and antioxidant-packed matcha layered with fresh strawberries.'
),
(
  'p-04',
  'Green Detox Cleanse',
  'Cold-pressed kale, English cucumber, green apple, ginger & lemon infusion.',
  'cleanse',
  7.99,
  4.7,
  86,
  'ORGANIC',
  '{"protein": "2.0g", "caffeine": "0mg", "calories": 110, "sugar": "14g", "volume": "450ml"}',
  '["Organic Kale", "English Cucumber", "Granny Smith Apple", "Fresh Ginger Root", "Lemon Juice"]',
  '{"potassium": "520mg", "calcium": "80mg", "vitaminA": "45%", "vitaminD": "0%", "iron": "12%"}',
  'Perfect for morning reset or intermittent fasting breaks.',
  'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
  true,
  false,
  'Green Detox Cleanse | Pure Cold-Pressed Juice',
  'Deep cellular alkalization and digestion reset.'
),
(
  'p-05',
  'Habanero Ginger Nitro Shot',
  'Concentrated raw ginger, turmeric root, black pepper extract & organic habanero drop.',
  'shot',
  4.50,
  4.9,
  310,
  'IMMUNITY SHOT',
  '{"protein": "0.5g", "caffeine": "0mg", "calories": 45, "sugar": "4g", "volume": "60ml"}',
  '["Cold-Pressed Ginger Root", "Raw Turmeric Root", "Black Pepper Extract", "Cayenne", "Lemon"]',
  '{"potassium": "190mg", "calcium": "15mg", "vitaminA": "30%", "vitaminD": "0%", "iron": "8%"}',
  'Take first thing in the morning or before cold immersion therapy.',
  'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80',
  true,
  true,
  'Habanero Ginger Nitro Shot | Immunity Booster',
  'Instant bioavailability shot for immunity, circulation, and anti-inflammation.'
)
ON CONFLICT (id) DO NOTHING;
`;
