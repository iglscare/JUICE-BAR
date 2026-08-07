import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { X, ShoppingBag, Check, ChevronLeft, ChevronRight, Award, Sparkles, BookOpen, Hand, Plus, Minus } from 'lucide-react';
import { Product } from '../types';

interface AnimatedPaperMenuProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddToCart: (product: Product) => void;
  onOpenCart: () => void;
}

// High-resolution photo fallbacks for all beverage categories
const FALLBACK_IMAGES: Record<string, string> = {
  elixir: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80',
  shake: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80',
  cleanse: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
  shot: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
  default: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80'
};

const getProductImage = (product: Product): string => {
  if (product.imageUrl && typeof product.imageUrl === 'string' && product.imageUrl.startsWith('http')) {
    return product.imageUrl;
  }
  if (product.image && typeof product.image === 'string' && product.image.startsWith('http')) {
    return product.image;
  }
  const categoryKey = product.category ? product.category.toLowerCase() : 'default';
  return FALLBACK_IMAGES[categoryKey] || FALLBACK_IMAGES.default;
};

export const AnimatedPaperMenu: React.FC<AnimatedPaperMenuProps> = ({
  isOpen,
  onClose,
  products,
  onAddToCart,
  onOpenCart,
}) => {
  const [currentPageSpread, setCurrentPageSpread] = useState<number>(1); // 1 = Pages 1 & 2, 2 = Pages 3 & 4
  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});
  
  // Book State: 'closed' -> 'opening' -> 'opened'
  const [bookState, setBookState] = useState<'closed' | 'opening' | 'opened'>('closed');
  
  const [isTurningPage, setIsTurningPage] = useState<boolean>(false);
  const [turnDirection, setTurnDirection] = useState<'next' | 'prev'>('next');
  
  // Selection Confirmation Modal State
  const [confirmProduct, setConfirmProduct] = useState<Product | null>(null);
  const [confirmQuantity, setConfirmQuantity] = useState<number>(1);
  const [confirmToast, setConfirmToast] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setBookState('closed');
      setCurrentPageSpread(1);
    }
  }, [isOpen]);

  const handleOpenCover = () => {
    setBookState('opening');
    setTimeout(() => {
      setBookState('opened');
    }, 850);
  };

  // Safe category filtering with guaranteed non-empty fallbacks
  const elixirs = products.filter((p) => p.category?.toLowerCase().includes('elixir'));
  const shakes = products.filter((p) => p.category?.toLowerCase().includes('shake'));
  const cleanses = products.filter((p) => p.category?.toLowerCase().includes('cleanse'));
  const shots = products.filter((p) => p.category?.toLowerCase().includes('shot'));

  const page1Items = elixirs.length > 0 ? elixirs : products.slice(0, 3);
  const page2Items = shakes.length > 0 ? shakes : products.slice(3, 6);
  const page3Items = cleanses.length > 0 ? cleanses : (products.slice(2, 5).length > 0 ? products.slice(2, 5) : products.slice(0, 3));
  const page4Items = shots.length > 0 ? shots : products.slice(0, 3);

  const handleOpenConfirm = (product: Product) => {
    setConfirmProduct(product);
    setConfirmQuantity(1);
  };

  const handleFinalConfirmOrder = () => {
    if (!confirmProduct) return;
    for (let i = 0; i < confirmQuantity; i++) {
      onAddToCart(confirmProduct);
    }
    setAddedItemIds((prev) => ({ ...prev, [confirmProduct.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [confirmProduct.id]: false }));
    }, 1500);

    setConfirmToast(`Confirmed! ${confirmQuantity}x ${confirmProduct.name} added to order bag.`);
    setConfirmProduct(null);
    setTimeout(() => {
      setConfirmToast(null);
    }, 3000);
  };

  const changePageSpread = (targetSpread: number, direction: 'next' | 'prev') => {
    if (targetSpread === currentPageSpread || isTurningPage) return;
    setTurnDirection(direction);
    setIsTurningPage(true);
    setTimeout(() => {
      setCurrentPageSpread(targetSpread);
    }, 250);
    setTimeout(() => {
      setIsTurningPage(false);
    }, 550);
  };

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -50 && currentPageSpread === 1) {
      changePageSpread(2, 'next');
    } else if (info.offset.x > 50 && currentPageSpread === 2) {
      changePageSpread(1, 'prev');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Dimmed Dark Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#000000]/92 backdrop-blur-md cursor-pointer"
          />

          {/* DEATH NOTE STYLE BLACK LEATHER BOOKLET CONTAINER */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 50, rotateX: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 50, rotateX: -25 }}
            transition={{ type: 'spring', damping: 22, stiffness: 180 }}
            className="relative w-full max-w-5xl my-auto rounded-[32px] overflow-hidden shadow-[0_35px_100px_rgba(0,0,0,0.95)] flex flex-col font-sans"
            style={{ perspective: '1600px' }}
          >
            {/* Minimalist Matte Black Leather Binder */}
            <div className="relative bg-[#0A0A0C] p-4 sm:p-6 md:p-8 border-2 border-slate-800 rounded-[32px] shadow-2xl">
              {/* Silver Edge Stitching */}
              <div className="absolute inset-3 border border-slate-800/80 rounded-[26px] pointer-events-none" />

              {/* DEATH NOTE MINIMALIST BLACK LEATHER COVER (POPS UP FIRST) */}
              <AnimatePresence>
                {bookState !== 'opened' && (
                  <motion.div
                    initial={{ rotateY: 0 }}
                    animate={{ rotateY: bookState === 'opening' ? -160 : 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: [0.25, 1, 0.5, 1] }}
                    onClick={bookState === 'closed' ? handleOpenCover : undefined}
                    className={`absolute inset-0 z-40 bg-[#08080A] p-8 sm:p-12 border-2 border-slate-800 rounded-[32px] flex flex-col items-center justify-center text-center shadow-2xl origin-left select-none ${
                      bookState === 'closed' ? 'cursor-pointer hover:border-slate-600' : ''
                    }`}
                    style={{ backfaceVisibility: 'hidden', transformStyle: 'preserve-3d' }}
                  >
                    {/* Metallic Silver Spine Accent */}
                    <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-slate-900 to-transparent border-r border-slate-800 pointer-events-none" />

                    <div className="w-20 h-20 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center mb-8 shadow-2xl">
                      <BookOpen className="w-10 h-10 text-white" />
                    </div>

                    {/* Death Note Typography Style Title */}
                    <h1 className="font-serif text-4xl sm:text-6xl font-black text-white tracking-[0.2em] uppercase mb-4 drop-shadow-lg">
                      FITNESS JUICE BAR
                    </h1>

                    <div className="w-24 h-0.5 bg-slate-700 mb-6" />

                    <p className="text-xs sm:text-sm font-mono text-slate-400 uppercase tracking-[0.3em] mb-12">
                      COLD-PRESSED ELIXIRS • ARTISAN MENU
                    </p>

                    {/* Interactive Prompt Button */}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-3 text-xs sm:text-sm font-mono text-black bg-white border border-slate-300 px-8 py-4 rounded-full shadow-2xl font-bold tracking-widest cursor-pointer"
                    >
                      <Hand className="w-4 h-4 text-black animate-pulse" />
                      <span>TAP BOOK TO OPEN</span>
                    </motion.div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onClose();
                      }}
                      className="absolute top-6 right-6 p-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* SELECTION CONFIRMATION MODAL */}
              <AnimatePresence>
                {confirmProduct && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setConfirmProduct(null)}
                      className="fixed inset-0 bg-black/75 backdrop-blur-sm cursor-pointer"
                    />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 20 }}
                      className="relative w-full max-w-md bg-[#0E0E12] text-white p-6 rounded-3xl border border-slate-700 shadow-2xl z-50 space-y-5"
                    >
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <div className="flex items-center gap-2 text-xs font-mono text-slate-300 font-bold uppercase tracking-wider">
                          <Sparkles className="w-4 h-4 text-white" />
                          <span>Confirm Order Selection</span>
                        </div>
                        <button
                          onClick={() => setConfirmProduct(null)}
                          className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex gap-4 items-center bg-slate-900 p-4 rounded-2xl border border-slate-800">
                        <img
                          src={getProductImage(confirmProduct)}
                          alt={confirmProduct.name}
                          className="w-16 h-16 rounded-xl object-cover border border-slate-700 shrink-0 shadow-sm"
                        />
                        <div>
                          <h4 className="font-serif font-bold text-base text-white">
                            {confirmProduct.name}
                          </h4>
                          <p className="text-xs font-mono text-emerald-400 font-bold mt-1">
                            ₹{confirmProduct.price.toFixed(2)} each
                          </p>
                        </div>
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center justify-between bg-slate-900 p-4 rounded-2xl border border-slate-800">
                        <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wide">
                          Select Quantity:
                        </span>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setConfirmQuantity((q) => Math.max(1, q - 1))}
                            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-center font-bold text-white transition-colors cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-mono text-base font-bold text-white px-2">
                            {confirmQuantity}
                          </span>
                          <button
                            onClick={() => setConfirmQuantity((q) => q + 1)}
                            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-center font-bold text-white transition-colors cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Subtotal & Confirm Action */}
                      <div className="pt-2 space-y-3">
                        <div className="flex items-center justify-between text-sm font-mono px-1">
                          <span className="text-slate-400 font-medium">Total Selection:</span>
                          <span className="font-serif text-xl font-bold text-white">
                            ₹{(confirmProduct.price * confirmQuantity).toFixed(2)}
                          </span>
                        </div>

                        <button
                          onClick={handleFinalConfirmOrder}
                          className="w-full bg-white hover:bg-slate-200 text-black font-serif font-bold py-3.5 rounded-full flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer text-sm tracking-wide"
                        >
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>Confirm & Add to Order</span>
                        </button>
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>

              {/* SUCCESS CONFIRMATION TOAST */}
              <AnimatePresence>
                {confirmToast && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute top-20 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white font-mono text-xs font-bold px-6 py-2.5 rounded-full shadow-2xl border border-emerald-400 flex items-center gap-2 pointer-events-none"
                  >
                    <Check className="w-4 h-4 text-white" />
                    <span>{confirmToast}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Black & White Hotel Header */}
              <div className="relative z-20 mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 text-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white text-black border border-slate-300 flex items-center justify-center font-serif font-bold text-xs shadow-md shrink-0">
                    <Award className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-white uppercase">
                      FITNESS JUICE BAR • MENU
                    </h2>
                    <p className="text-xs font-mono text-slate-400 tracking-[0.2em] font-semibold uppercase mt-0.5">
                      COLD PRESSED SELECTION • TABLE SERVICE
                    </p>
                  </div>
                </div>

                {/* Page Navigation Controls */}
                <div className="flex items-center gap-2">
                  <div className="bg-[#050505] border border-slate-800 rounded-full p-1 flex items-center gap-1 text-xs">
                    <button
                      onClick={() => changePageSpread(1, 'prev')}
                      className={`px-4 py-1.5 rounded-full font-serif text-xs font-bold transition-all cursor-pointer ${
                        currentPageSpread === 1
                          ? 'bg-white text-black shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Pages 1 & 2
                    </button>
                    <button
                      onClick={() => changePageSpread(2, 'next')}
                      className={`px-4 py-1.5 rounded-full font-serif text-xs font-bold transition-all cursor-pointer ${
                        currentPageSpread === 2
                          ? 'bg-white text-black shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Pages 3 & 4
                    </button>
                  </div>

                  <button
                    onClick={onClose}
                    className="p-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 transition-colors cursor-pointer"
                    aria-label="Close menu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Swipe Instructions */}
              <div className="relative z-20 mb-3 flex items-center justify-between text-xs font-mono text-slate-400 px-2 font-medium">
                <span className="flex items-center gap-2 text-slate-300 font-semibold">
                  <Hand className="w-4 h-4 text-white animate-pulse" />
                  <span>Tap any item to confirm selection</span>
                </span>
                <span className="hidden sm:inline-block text-slate-400 font-medium">
                  📖 Drag or click to flip pages
                </span>
              </div>

              {/* Open Booklet Facing Pages Area (Pure Crisp White & Light Slate) */}
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={handleDragEnd}
                className="relative z-10 bg-white rounded-2xl shadow-[inset_0_0_30px_rgba(0,0,0,0.06)] border border-slate-200 overflow-hidden flex flex-col md:flex-row min-h-[490px] cursor-grab active:cursor-grabbing"
              >
                {/* Central Book Spine Crease & Shadow */}
                <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-black/10 via-black/25 to-black/10 z-20 pointer-events-none" />

                {/* REAL 3D PHYSICAL PAGE FLIP LEAF ANIMATION OVERLAY */}
                <AnimatePresence>
                  {isTurningPage && (
                    <motion.div
                      initial={{ rotateY: turnDirection === 'next' ? 0 : -180 }}
                      animate={{ rotateY: turnDirection === 'next' ? -180 : 0 }}
                      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                      className="hidden md:block absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-[#F8FAFC] to-[#FFFFFF] border-r border-slate-300 shadow-2xl z-30 origin-left"
                      style={{
                        left: '50%',
                        transformStyle: 'preserve-3d',
                        backfaceVisibility: 'hidden'
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-l from-black/20 via-black/5 to-transparent pointer-events-none" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ANIMATED PAGE SPREAD 1: PAGES 1 & 2 */}
                {currentPageSpread === 1 && (
                  <motion.div
                    key="spread-1"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                    className="w-full flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-200"
                  >
                    {/* LEFT PAGE (PAGE 1): COLD PRESSED ELIXIRS */}
                    <div className="flex-1 p-6 bg-white space-y-4 relative">
                      <div className="text-center border-b-2 border-slate-900 pb-3">
                        <span className="text-xs font-mono text-slate-500 font-bold tracking-[0.25em] uppercase block mb-1">
                          ✦ CHAPTER I ✦
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl font-black text-slate-900 tracking-wide uppercase">
                          ~ Cold-Pressed Elixirs ~
                        </h3>
                      </div>

                      <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
                        {page1Items.map((item) => {
                          const imgSrc = getProductImage(item);
                          const isAdded = !!addedItemIds[item.id];
                          return (
                            <motion.div
                              key={item.id}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => handleOpenConfirm(item)}
                              className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex gap-4 items-center relative overflow-hidden select-none ${
                                isAdded
                                  ? 'bg-emerald-50 border-emerald-500 shadow-md'
                                  : 'bg-white hover:bg-slate-50 border-slate-200/90 shadow-xs hover:border-slate-400'
                              }`}
                            >
                              <img
                                src={imgSrc}
                                alt={item.name}
                                className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0 shadow-xs"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = FALLBACK_IMAGES.elixir;
                                }}
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                  <h4 className="font-serif font-bold text-base text-slate-900 truncate">
                                    {item.name}
                                  </h4>
                                  <span className="font-serif font-bold text-xs sm:text-sm text-white bg-black px-3 py-1 rounded-full shadow-xs shrink-0">
                                    ₹{item.price.toFixed(2)}
                                  </span>
                                </div>
                                <div className="flex items-center justify-between mt-2">
                                  <span className="text-xs font-mono font-medium text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
                                    🔥 {item.specs?.calories || 120} kcal • {item.specs?.volume || '350ml'}
                                  </span>

                                  {isAdded ? (
                                    <span className="text-xs font-bold font-mono text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-300">
                                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                                      <span>Confirmed</span>
                                    </span>
                                  ) : (
                                    <span className="text-[11px] font-mono text-slate-500 font-semibold group-hover:text-black">
                                      Tap to Confirm →
                                    </span>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>

                      <div className="absolute bottom-2 left-0 right-0 text-center text-xs font-mono font-semibold text-slate-400">
                        — Page 1 —
                      </div>
                    </div>

                    {/* RIGHT PAGE (PAGE 2): PROTEIN SHAKES */}
                    <div className="flex-1 p-6 bg-slate-50 space-y-4 relative">
                      <div className="text-center border-b-2 border-slate-900 pb-3">
                        <span className="text-xs font-mono text-slate-500 font-bold tracking-[0.25em] uppercase block mb-1">
                          ✦ CHAPTER II ✦
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl font-black text-slate-900 tracking-wide uppercase">
                          ~ High-Protein Shakes ~
                        </h3>
                      </div>

                      <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
                        {page2Items.map((item) => {
                          const imgSrc = getProductImage(item);
                          const isAdded = !!addedItemIds[item.id];
                          return (
                            <motion.div
                              key={item.id}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => handleOpenConfirm(item)}
                              className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex gap-4 items-center relative overflow-hidden select-none ${
                                isAdded
                                  ? 'bg-emerald-50 border-emerald-500 shadow-md'
                                  : 'bg-white hover:bg-slate-100 border-slate-200/90 shadow-xs hover:border-slate-400'
                              }`}
                            >
                              <img
                                src={imgSrc}
                                alt={item.name}
                                className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0 shadow-xs"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = FALLBACK_IMAGES.shake;
                                }}
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                  <h4 className="font-serif font-bold text-base text-slate-900 truncate">
                                    {item.name}
                                  </h4>
                                  <span className="font-serif font-bold text-xs sm:text-sm text-white bg-black px-3 py-1 rounded-full shadow-xs shrink-0">
                                    ₹{item.price.toFixed(2)}
                                  </span>
                                </div>
                                <div className="flex items-center justify-between mt-2">
                                  <span className="text-xs font-mono font-medium text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
                                    ⚡ {item.specs?.protein || '25g Protein'}
                                  </span>

                                  {isAdded ? (
                                    <span className="text-xs font-bold font-mono text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-300">
                                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                                      <span>Confirmed</span>
                                    </span>
                                  ) : (
                                    <span className="text-[11px] font-mono text-slate-500 font-semibold group-hover:text-black">
                                      Tap to Confirm →
                                    </span>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>

                      <div className="absolute bottom-2 left-0 right-0 text-center text-xs font-mono font-semibold text-slate-400">
                        — Page 2 —
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ANIMATED PAGE SPREAD 2: PAGES 3 & 4 */}
                {currentPageSpread === 2 && (
                  <motion.div
                    key="spread-2"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                    className="w-full flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-200"
                  >
                    {/* LEFT PAGE (PAGE 3): ORGANIC CLEANSES */}
                    <div className="flex-1 p-6 bg-white space-y-4 relative">
                      <div className="text-center border-b-2 border-slate-900 pb-3">
                        <span className="text-xs font-mono text-slate-500 font-bold tracking-[0.25em] uppercase block mb-1">
                          ✦ CHAPTER III ✦
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl font-black text-slate-900 tracking-wide uppercase">
                          ~ Organic Wellness Cleanses ~
                        </h3>
                      </div>

                      <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
                        {page3Items.map((item) => {
                          const imgSrc = getProductImage(item);
                          const isAdded = !!addedItemIds[item.id];
                          return (
                            <motion.div
                              key={item.id}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => handleOpenConfirm(item)}
                              className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex gap-4 items-center relative overflow-hidden select-none ${
                                isAdded
                                  ? 'bg-emerald-50 border-emerald-500 shadow-md'
                                  : 'bg-white hover:bg-slate-50 border-slate-200/90 shadow-xs hover:border-slate-400'
                              }`}
                            >
                              <img
                                src={imgSrc}
                                alt={item.name}
                                className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0 shadow-xs"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = FALLBACK_IMAGES.cleanse;
                                }}
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                  <h4 className="font-serif font-bold text-base text-slate-900 truncate">
                                    {item.name}
                                  </h4>
                                  <span className="font-serif font-bold text-xs sm:text-sm text-white bg-black px-3 py-1 rounded-full shadow-xs shrink-0">
                                    ₹{item.price.toFixed(2)}
                                  </span>
                                </div>
                                <div className="flex items-center justify-between mt-2">
                                  <span className="text-xs font-mono font-medium text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
                                    🔥 {item.specs?.calories || 110} kcal • Detox Pack
                                  </span>

                                  {isAdded ? (
                                    <span className="text-xs font-bold font-mono text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-300">
                                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                                      <span>Confirmed</span>
                                    </span>
                                  ) : (
                                    <span className="text-[11px] font-mono text-slate-500 font-semibold group-hover:text-black">
                                      Tap to Confirm →
                                    </span>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>

                      <div className="absolute bottom-2 left-0 right-0 text-center text-xs font-mono font-semibold text-slate-400">
                        — Page 3 —
                      </div>
                    </div>

                    {/* RIGHT PAGE (PAGE 4): IMMUNITY SHOTS */}
                    <div className="flex-1 p-6 bg-slate-50 space-y-4 relative">
                      <div className="text-center border-b-2 border-slate-900 pb-3">
                        <span className="text-xs font-mono text-slate-500 font-bold tracking-[0.25em] uppercase block mb-1">
                          ✦ CHAPTER IV ✦
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl font-black text-slate-900 tracking-wide uppercase">
                          ~ Concentrated Immunity Shots ~
                        </h3>
                      </div>

                      <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
                        {page4Items.map((item) => {
                          const imgSrc = getProductImage(item);
                          const isAdded = !!addedItemIds[item.id];
                          return (
                            <motion.div
                              key={item.id}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => handleOpenConfirm(item)}
                              className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex gap-4 items-center relative overflow-hidden select-none ${
                                isAdded
                                  ? 'bg-emerald-50 border-emerald-500 shadow-md'
                                  : 'bg-white hover:bg-slate-100 border-slate-200/90 shadow-xs hover:border-slate-400'
                              }`}
                            >
                              <img
                                src={imgSrc}
                                alt={item.name}
                                className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0 shadow-xs"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = FALLBACK_IMAGES.shot;
                                }}
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2">
                                  <h4 className="font-serif font-bold text-base text-slate-900 truncate">
                                    {item.name}
                                  </h4>
                                  <span className="font-serif font-bold text-xs sm:text-sm text-white bg-black px-3 py-1 rounded-full shadow-xs shrink-0">
                                    ₹{item.price.toFixed(2)}
                                  </span>
                                </div>
                                <div className="flex items-center justify-between mt-2">
                                  <span className="text-xs font-mono font-medium text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
                                    ⚡ {item.specs?.volume || '60ml Nitro Shot'}
                                  </span>

                                  {isAdded ? (
                                    <span className="text-xs font-bold font-mono text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-300">
                                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                                      <span>Confirmed</span>
                                    </span>
                                  ) : (
                                    <span className="text-[11px] font-mono text-slate-500 font-semibold group-hover:text-black">
                                      Tap to Confirm →
                                    </span>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>

                      <div className="absolute bottom-2 left-0 right-0 text-center text-xs font-mono font-semibold text-slate-400">
                        — Page 4 —
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>

              {/* Book Bottom Action Footer */}
              <div className="relative z-20 mt-4 flex items-center justify-between text-white text-xs font-serif">
                <div className="flex items-center gap-2">
                  <button
                    disabled={currentPageSpread === 1}
                    onClick={() => changePageSpread(1, 'prev')}
                    className="px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 disabled:opacity-40 border border-slate-800 cursor-pointer flex items-center gap-1.5 text-xs font-bold transition-all text-white"
                  >
                    <ChevronLeft className="w-4 h-4 text-white" />
                    <span className="hidden sm:inline">Prev Page</span>
                  </button>
                  <button
                    disabled={currentPageSpread === 2}
                    onClick={() => changePageSpread(2, 'next')}
                    className="px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 disabled:opacity-40 border border-slate-800 cursor-pointer flex items-center gap-1.5 text-xs font-bold transition-all text-white"
                  >
                    <span className="hidden sm:inline">Next Page</span>
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onOpenCart();
                  }}
                  className="bg-white hover:bg-slate-200 text-black font-serif font-bold px-7 py-3 rounded-full flex items-center gap-2 shadow-xl transition-all cursor-pointer text-xs sm:text-sm tracking-widest uppercase"
                >
                  <ShoppingBag className="w-4 h-4 text-black" />
                  <span>View Order Bag & Checkout</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AnimatedPaperMenu;
