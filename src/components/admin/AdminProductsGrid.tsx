import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Flame, CheckCircle, Edit3, MoreHorizontal } from 'lucide-react';
import { Product } from '../../types';

interface ProductsGridProps {
  products?: Product[];
  onToggleStock?: (productId: string) => void;
  onUpdateProductPrice?: (productId: string, newPrice: number) => void;
}

const defaultPopularProducts = [
  {
    id: 'crushed-pineapple-sriracha',
    name: 'Pineapple Sriracha Elixir',
    subtext: 'Cold-pressed pineapple, organic sriracha & ginger heat.',
    badge: 'BEST SELLER',
    badgeColor: 'bg-amber-400 text-black',
    inStock: true,
    protein: '20g Protein',
    calories: '120 kcal',
    soldCount: '1,246',
    price: 8.99,
    image: '/cold_press_elixir.png',
  },
  {
    id: 'crushed-habanero-garlic',
    name: 'Habanero Ginger Nitro',
    subtext: 'Cold-pressed apples, habanero, roasted ginger & lemon.',
    badge: 'CHEF FAVORITE',
    badgeColor: 'bg-amber-100 text-amber-900',
    inStock: true,
    protein: '20g Protein',
    calories: '110 kcal',
    soldCount: '987',
    price: 8.99,
    image: '/cold_press_elixir.png',
  },
  {
    id: 'crushed-cherry-garlic',
    name: 'Dark Cherry Adaptogen',
    subtext: 'Tart cherries, roasted garlic, aged balsamic & ashwagandha.',
    badge: 'AWARD WINNER',
    badgeColor: 'bg-purple-100 text-purple-900',
    inStock: true,
    protein: '20g Protein',
    calories: '125 kcal',
    soldCount: '876',
    price: 9.99,
    image: '/macro_nutrition_elixir.png',
  },
  {
    id: 'green-detox-smoothie',
    name: 'Green Detox Smoothie',
    subtext: 'Kale, cucumber, celery, apple, lemon & spirulina.',
    badge: null,
    inStock: true,
    protein: '15g Protein',
    calories: '95 kcal',
    soldCount: '754',
    price: 7.99,
    image: '/cold_press_elixir.png',
  },
  {
    id: 'superfood-acai-bowl',
    name: 'Superfood Acai Bowl',
    subtext: 'Acai, berries, banana, granola, chia seeds & almond butter.',
    badge: null,
    inStock: true,
    protein: '10g Protein',
    calories: '320 kcal',
    soldCount: '643',
    price: 10.99,
    image: '/macro_nutrition_elixir.png',
  },
  {
    id: '3-day-cleanse-pack',
    name: '3-Day Cleanse Pack',
    subtext: 'Complete reset with juices, shots & plant-based elixirs.',
    badge: null,
    inStock: true,
    protein: 'Full Cleanse',
    calories: 'Daily Detox',
    soldCount: '532',
    price: 89.09,
    image: '/amber_glass_bottling.png',
  },
];

export const AdminProductsGrid: React.FC<ProductsGridProps> = () => {
  return (
    <div className="w-full bg-white rounded-[32px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 mb-8">
      {/* Header Row */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-serif text-xl font-bold text-slate-900">
            Popular Products
          </h3>
          <span className="text-xs text-slate-500 block font-mono">
            Live store catalog & units sold
          </span>
        </div>

        <button className="text-xs text-slate-500 hover:text-slate-900 font-semibold flex items-center gap-1">
          View All Products
        </button>
      </div>

      {/* Grid of 6 Luxury Inventory Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {defaultPopularProducts.map((product) => (
          <motion.div
            key={product.id}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="bg-slate-50/70 rounded-[24px] p-4 border border-slate-100 flex flex-col justify-between hover:shadow-lg hover:bg-white transition-all duration-300 group cursor-pointer"
          >
            <div>
              {/* Badges Bar */}
              <div className="flex items-center justify-between gap-1 mb-3">
                {product.badge ? (
                  <span
                    className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${product.badgeColor}`}
                  >
                    {product.badge}
                  </span>
                ) : (
                  <div />
                )}

                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  IN STOCK
                </span>
              </div>

              {/* Product Thumbnail Image */}
              <div className="w-full h-32 rounded-2xl bg-white overflow-hidden mb-3 shadow-sm border border-slate-100 relative">
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.src = '/cold_press_elixir.png';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <h4 className="font-serif text-sm font-bold text-slate-900 mb-1 leading-snug truncate">
                {product.name}
              </h4>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-3 line-clamp-2">
                {product.subtext}
              </p>

              {/* Specs Pills */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className="bg-white border border-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                  ⚡ {product.protein}
                </span>
                <span className="bg-white border border-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                  🌱 {product.calories}
                </span>
              </div>
            </div>

            {/* Bottom Sold Count & Price Bar */}
            <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-mono block">Sold</span>
                <span className="font-bold text-slate-700">{product.soldCount}</span>
              </div>

              <span className="font-mono text-sm font-bold text-slate-900">
                ${product.price.toFixed(2)}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
export default AdminProductsGrid;
