import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, QrCode } from 'lucide-react';
import { useTableSessionStore } from '../../store/tableSessionStore';

export const QRCartDrawer: React.FC = () => {
  const {
    tableId,
    sessionToken,
    cart,
    specialInstructions,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    setSpecialInstructions,
    placeOrder,
  } = useTableSessionStore();

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.05 * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    placeOrder();
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 pointer-events-auto"
          />

          {/* Slide-over Panel from Right */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white text-[#051A24] z-50 flex flex-col shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-serif text-xl font-bold text-[#051A24]">
                    Your Order Cart
                  </h2>
                  <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <QrCode className="w-3 h-3" /> Table #{tableId}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  Session: {sessionToken}
                </p>
              </div>

              <button
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
                className="p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-[#051A24] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 space-y-3 py-12">
                  <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
                    🛒
                  </div>
                  <p className="text-sm font-medium text-slate-500">Your cart is empty</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="text-xs font-bold text-emerald-600 hover:underline"
                  >
                    Explore Juice Bar Menu
                  </button>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-4 bg-slate-50/80 p-3.5 rounded-2xl border border-slate-100"
                    >
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-xl shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-[#051A24] truncate">
                          {item.product.name}
                        </h4>
                        <div className="text-xs text-slate-400 font-mono mt-0.5">
                          ₹{item.product.price} each
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, -1)}
                            className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-xs font-bold hover:bg-slate-100 text-[#051A24]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-[#051A24] w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, 1)}
                            className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-xs font-bold hover:bg-slate-100 text-[#051A24]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-extrabold text-[#051A24] block">
                          ₹{item.product.price * item.quantity}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-1 text-slate-400 hover:text-red-600 transition-colors mt-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Special Preparation Instructions Box */}
                  <div className="pt-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 font-mono uppercase">
                      Special Kitchen Instructions
                    </label>
                    <textarea
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                      placeholder="E.g., Less ice, extra lemon, allergy notes..."
                      rows={2}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-[#051A24] placeholder-slate-400 focus:outline-none focus:border-emerald-600 resize-none"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Drawer Footer & Checkout Button */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-slate-100 bg-slate-50/50 space-y-4">
                {/* Cost Summary */}
                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#051A24]">₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated GST (5%)</span>
                    <span className="font-semibold text-[#051A24]">₹{tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-extrabold text-[#051A24]">
                    <span>Total Amount</span>
                    <span className="text-base text-emerald-700">₹{total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Zero-Friction Info */}
                <div className="bg-emerald-50/80 border border-emerald-200/60 rounded-xl p-2.5 flex items-center gap-2 text-[11px] text-emerald-900 font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>No login or sign-up required. Sent straight to Kitchen.</span>
                </div>

                {/* Place Order CTA */}
                <button
                  onClick={handleCheckout}
                  className="w-full bg-[#051A24] hover:bg-emerald-700 text-white font-bold py-4 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-sm"
                >
                  <span>Place Order (Table #{tableId})</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default QRCartDrawer;
