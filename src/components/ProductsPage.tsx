import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CopyrightBar } from './CopyrightBar';
import { Product, CartItem, User } from '../types';
import { Search, Filter, Plus, Check, Star, Zap, Droplets, Flame, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProductsPageProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenLogin: () => void;
  onOpenAdmin: () => void;
  onNavigatePage: (page: 'store' | 'products' | 'admin') => void;
  currentUser: User | null;
  onLogout: () => void;
  onOpenBooking: () => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  products,
  onAddToCart,
  cartCount,
  onOpenCart,
  onOpenLogin,
  onOpenAdmin,
  onNavigatePage,
  currentUser,
  onLogout,
  onOpenBooking,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'elixir', label: 'Cold-Pressed Elixirs' },
    { id: 'shake', label: 'Protein Shakes' },
    { id: 'cleanse', label: 'Cleanse Packs' },
    { id: 'shot', label: 'Adaptogen Shots' },
  ];

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subtext.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAdd = (product: Product, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    onAddToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-[#051A24] font-sans flex flex-col justify-between">
      <div>
        {/* Navigation Bar */}
        <Navbar
          cartCount={cartCount}
          onOpenCart={onOpenCart}
          onOpenLogin={onOpenLogin}
          onOpenAdmin={onOpenAdmin}
          onNavigatePage={onNavigatePage}
          currentPage="products"
          currentUser={currentUser}
          onLogout={onLogout}
        />

        {/* Page Hero Header */}
        <div className="bg-[#051A24] text-white py-16 px-6 text-center relative overflow-hidden">
          <div className="max-w-4xl mx-auto space-y-4 relative z-10">
            <span className="bg-emerald-500/20 text-emerald-300 text-xs font-mono font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-emerald-500/30 inline-block">
              Organic Cold-Pressed Juices & Shakes
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Full Product Catalog & Nutrition Specifications
            </h1>
            <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Explore our complete collection of raw cold-pressed juices, protein shakes, adaptogen shots, and wellness cleanses bottled fresh daily.
            </p>

            {/* Search Bar */}
            <div className="pt-4 max-w-md mx-auto relative">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by juice name or ingredients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-full pl-12 pr-6 py-3 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400 focus:bg-white/20 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Category Filters Toolbar */}
        <div className="max-w-[1320px] mx-auto px-6 py-8">
          <div className="flex items-center justify-between flex-wrap gap-4 border-b border-slate-200 pb-6">
            <div className="flex items-center gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#051A24] text-white shadow-md scale-105'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="text-xs text-slate-500 font-mono">
              Showing <strong>{filteredProducts.length}</strong> items
            </div>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setSelectedProductModal(product)}
                className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-200/80 hover:shadow-xl hover:border-emerald-200 transition-all duration-300 flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  {/* Image & Badge */}
                  <div className="relative mb-6 overflow-hidden rounded-2xl bg-slate-100 h-56 flex items-center justify-center">
                    {product.badge && (
                      <span className="absolute top-3 left-3 z-10 bg-slate-900 text-white text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                        {product.badge}
                      </span>
                    )}
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1622597467836-f3285f2131b7?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="flex items-center gap-1 mb-2 text-xs font-semibold text-slate-700">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{product.rating}</span>
                    <span className="text-slate-400">({product.reviewsCount} reviews)</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-1">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-2">
                    {product.subtext}
                  </p>

                  {/* Nutrition Specs Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="bg-slate-100 text-slate-800 text-[10px] font-medium px-2.5 py-1 rounded-full">
                      ⚡ {product.specs.protein}
                    </span>
                    <span className="bg-slate-100 text-slate-800 text-[10px] font-medium px-2.5 py-1 rounded-full">
                      🌱 {product.specs.calories} kcal
                    </span>
                    <span className="bg-slate-100 text-slate-800 text-[10px] font-medium px-2.5 py-1 rounded-full">
                      💧 {product.specs.volume}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="font-mono text-xl font-bold text-slate-900">
                    ₹{product.price.toFixed(2)}
                  </span>

                  <button
                    onClick={(e) => handleAdd(product, e)}
                    className={`px-5 py-2.5 rounded-full font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm cursor-pointer ${
                      addedId === product.id
                        ? 'bg-emerald-600 text-white scale-105'
                        : 'bg-[#051A24] hover:bg-emerald-600 text-white'
                    }`}
                  >
                    {addedId === product.id ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    <span>{addedId === product.id ? 'Added!' : 'Add to Cart'}</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Detail Product Modal */}
      <AnimatePresence>
        {selectedProductModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[36px] max-w-2xl w-full p-6 md:p-8 border border-slate-100 shadow-2xl relative space-y-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={selectedProductModal.imageUrl}
                    alt={selectedProductModal.name}
                    className="w-20 h-20 rounded-2xl object-cover border border-slate-200"
                  />
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      {selectedProductModal.category}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-slate-900 mt-1">
                      {selectedProductModal.name}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedProductModal(null)}
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600"
                >
                  ✕
                </button>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedProductModal.subtext}
              </p>

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 space-y-2 text-xs">
                <h4 className="font-bold text-slate-900 uppercase font-mono tracking-wider">
                  Organic Raw Ingredients:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProductModal.ingredients.map((ing, idx) => (
                    <span key={idx} className="bg-white px-3 py-1 rounded-full border border-slate-200 text-slate-700 font-medium">
                      ✓ {ing}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="font-mono text-2xl font-bold text-slate-900">
                  ₹{selectedProductModal.price.toFixed(2)}
                </span>
                <button
                  onClick={() => {
                    onAddToCart(selectedProductModal);
                    setSelectedProductModal(null);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-full text-xs flex items-center gap-2 shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add to Order Cart</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer onOpenBooking={onOpenBooking} />
      <CopyrightBar />
    </div>
  );
};

export default ProductsPage;
