import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Check, ShoppingBag, Flame, Zap, ArrowLeft, QrCode } from 'lucide-react';
import { QR_CATEGORIES, QR_PRODUCTS, QRProduct } from '../../data/qrProductsData';
import { useTableSessionStore } from '../../store/tableSessionStore';
import { FitnessLogo } from '../FitnessLogo';

export const QRMenuCatalog: React.FC = () => {
  const {
    tableId,
    cart,
    addToCart,
    setIsCartOpen,
    setActiveView,
    activeOrder,
  } = useTableSessionStore();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [addedAnimationId, setAddedAnimationId] = useState<string | null>(null);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartAmount = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const filteredProducts = QR_PRODUCTS.filter((product) => {
    const matchesCat = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleAdd = (product: QRProduct, e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    setAddedAnimationId(product.id);
    setTimeout(() => {
      setAddedAnimationId(null);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-[#051A24] pb-28">
      {/* Top Header Sticky Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveView('landing')}
              aria-label="Back to welcome"
              className="p-2 rounded-full hover:bg-slate-100 text-[#051A24] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <FitnessLogo size="sm" showText={true} />
          </div>

          <div className="flex items-center gap-3">
            {/* Live Order Tracker Trigger if active order exists */}
            {activeOrder && (
              <button
                onClick={() => setActiveView('status')}
                className="hidden sm:inline-flex items-center gap-2 bg-amber-50 text-amber-900 border border-amber-200 px-3.5 py-1.5 rounded-full text-xs font-bold animate-pulse"
              >
                <span>Order #{activeOrder.id} Active</span>
              </button>
            )}

            {/* Table Badge */}
            <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-900 border border-emerald-200/80 px-3.5 py-1.5 rounded-full text-xs font-bold">
              <QrCode className="w-3.5 h-3.5 text-emerald-600" />
              <span>Table #{tableId}</span>
            </div>
          </div>
        </div>

        {/* Category Pills Slider */}
        <div className="max-w-6xl mx-auto px-4 md:px-8 pb-3 overflow-x-auto no-scrollbar flex items-center gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#051A24] text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All Items ({QR_PRODUCTS.length})
          </button>
          {QR_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-all shrink-0 cursor-pointer flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-[#051A24] text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-4 md:px-8 pt-6">
        {/* Search Bar */}
        <div className="mb-6 relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search cold pressed juices, protein, smoothies..."
            className="w-full bg-white border border-slate-200 focus:border-emerald-600 rounded-full py-3 pl-11 pr-4 text-xs md:text-sm text-[#051A24] placeholder-slate-400 focus:outline-none shadow-xs transition-all"
          />
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-[28px] border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] p-5 flex flex-col justify-between hover:shadow-xl transition-all duration-300 group"
              >
                <div>
                  {/* Image Container with Badges */}
                  <div className="relative mb-4 rounded-2xl overflow-hidden bg-slate-50 h-48 flex items-center justify-center">
                    {product.badge && (
                      <span className="absolute top-3 left-3 z-10 bg-[#051A24] text-white text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                        {product.badge}
                      </span>
                    )}
                    {product.volume && (
                      <span className="absolute bottom-3 right-3 z-10 bg-white/90 backdrop-blur-md text-[#051A24] text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md shadow-xs">
                        {product.volume}
                      </span>
                    )}
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-serif text-lg md:text-xl font-bold text-[#051A24] mb-1.5 leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Nutritional Macros Pills */}
                  <div className="flex items-center gap-2 mb-5">
                    <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-900 border border-amber-200/60 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                      <Flame className="w-3 h-3 text-amber-600" />
                      <span>{product.calories} kcal</span>
                    </span>
                    <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-900 border border-emerald-200/60 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                      <Zap className="w-3 h-3 text-emerald-600" />
                      <span>{product.protein}g protein</span>
                    </span>
                  </div>
                </div>

                {/* Price & Action Button */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono uppercase">Price</span>
                    <span className="text-xl font-extrabold text-[#051A24]">
                      ₹{product.price}
                    </span>
                  </div>

                  <button
                    onClick={(e) => handleAdd(product, e)}
                    className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-sm ${
                      addedAnimationId === product.id
                        ? 'bg-emerald-600 text-white scale-105'
                        : 'bg-[#051A24] hover:bg-emerald-600 text-white'
                    }`}
                  >
                    {addedAnimationId === product.id ? (
                      <>
                        <Check className="w-4 h-4" /> Added
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" /> Add to Order
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* Floating Bottom Cart Bar */}
      {totalCartCount > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-6 left-0 right-0 z-40 px-4 max-w-md mx-auto pointer-events-auto"
        >
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-[#051A24] hover:bg-emerald-700 text-white rounded-full p-4 shadow-[0_15px_35px_rgba(5,26,36,0.3)] flex items-center justify-between transition-all duration-300 cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full bg-emerald-500 text-[#051A24] flex items-center justify-center font-bold">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white text-[#051A24] text-[11px] font-mono font-bold flex items-center justify-center shadow-xs">
                  {totalCartCount}
                </span>
              </div>
              <div className="text-left">
                <span className="text-xs text-slate-300 block leading-none font-medium mb-1">
                  Table #{tableId} Cart
                </span>
                <span className="text-sm font-bold text-white">
                  {totalCartCount} {totalCartCount === 1 ? 'Item' : 'Items'} • ₹{totalCartAmount.toFixed(2)}
                </span>
              </div>
            </div>

            <span className="bg-white/10 group-hover:bg-white/20 text-white text-xs font-bold px-4 py-2 rounded-full transition-colors flex items-center gap-1">
              View Cart →
            </span>
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default QRMenuCatalog;
