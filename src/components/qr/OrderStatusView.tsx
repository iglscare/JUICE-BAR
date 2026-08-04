import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Clock, ChefHat, Sparkles, ShoppingBag, ArrowLeft, QrCode, Bell } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTableSessionStore, OrderStatus } from '../../store/tableSessionStore';
import { FitnessLogo } from '../FitnessLogo';

const STATUS_STEPS: { key: OrderStatus; label: string; icon: string; desc: string }[] = [
  { key: 'Pending', label: 'Order Sent', icon: '📝', desc: 'Received by kitchen bar' },
  { key: 'Preparing', label: 'Preparing', icon: '⚡', desc: 'Cold pressing your juice' },
  { key: 'Ready', label: 'Ready for Pickup', icon: '🎉', desc: 'Collect at counter' },
  { key: 'Collected', label: 'Completed', icon: '✅', desc: 'Enjoy your fresh elixir' },
];

export const OrderStatusView: React.FC = () => {
  const {
    tableId,
    activeOrder,
    setActiveView,
    showReadyNotification,
    readyNotificationOrder,
    dismissReadyNotification,
  } = useTableSessionStore();

  const currentStatus = activeOrder?.status || 'Pending';

  const getStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'Pending':
        return 0;
      case 'Preparing':
        return 1;
      case 'Ready':
        return 2;
      case 'Collected':
        return 3;
      default:
        return 0;
    }
  };

  const activeStepIdx = getStepIndex(currentStatus);

  // Trigger confetti when order becomes Ready or when showReadyNotification triggers
  useEffect(() => {
    if (showReadyNotification || currentStatus === 'Ready') {
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#051A24', '#059669', '#10B981', '#F59E0B'],
        });
      } catch {
        // Fallback gracefully if confetti unavailable
      }
    }
  }, [showReadyNotification, currentStatus]);

  if (!activeOrder) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center text-[#051A24]">
        <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center text-2xl mb-4">
          🥤
        </div>
        <h2 className="font-serif text-2xl font-bold mb-2">No Active Order Found</h2>
        <p className="text-xs text-slate-500 max-w-xs mb-6">
          You haven't placed an order at Table #{tableId} yet. Browse our menu to get started.
        </p>
        <button
          onClick={() => setActiveView('menu')}
          className="bg-[#051A24] text-white font-bold text-xs px-6 py-3 rounded-full shadow-md hover:bg-emerald-700 transition-colors"
        >
          View Menu Catalog
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 text-[#051A24] pb-24 relative overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-3xl mx-auto px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveView('menu')}
              aria-label="Back to menu"
              className="p-2 rounded-full hover:bg-slate-100 text-[#051A24] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <FitnessLogo size="sm" showText={true} />
          </div>

          <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-900 border border-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold">
            <QrCode className="w-3.5 h-3.5 text-emerald-600" />
            <span>Table #{tableId}</span>
          </div>
        </div>
      </header>

      {/* Main Order Card */}
      <main className="max-w-2xl mx-auto px-6 pt-8 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[36px] border border-slate-200/80 shadow-[0_15px_45px_rgba(5,26,36,0.06)] p-6 md:p-10 mb-8"
        >
          {/* Header Specs */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 pb-6 mb-8 gap-4">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold block mb-1">
                Live Kitchen Order Tracking
              </span>
              <h1 className="font-serif text-3xl md:text-4xl font-extrabold text-[#051A24] tracking-tight">
                Order #{activeOrder.id}
              </h1>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl flex items-center gap-3">
              <div className="text-right text-xs">
                <span className="text-slate-400 block font-mono text-[10px]">TABLE ASSIGNED</span>
                <span className="font-bold text-[#051A24]">Table #{tableId}</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#051A24] text-white font-bold flex items-center justify-center text-xs">
                #{tableId}
              </div>
            </div>
          </div>

          {/* Animated Progress Bar */}
          <div className="mb-10">
            <div className="flex justify-between items-center text-xs font-bold text-[#051A24] mb-3">
              <span>Current Status</span>
              <span className="text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full font-mono text-[11px] border border-emerald-200">
                {currentStatus.toUpperCase()}
              </span>
            </div>

            {/* Track Line */}
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden relative">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: `${((activeStepIdx + 1) / STATUS_STEPS.length) * 100}%` }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="h-full bg-gradient-to-r from-[#051A24] via-emerald-600 to-emerald-500 rounded-full"
              />
            </div>
          </div>

          {/* Timeline Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
            {STATUS_STEPS.map((step, idx) => {
              const isCompleted = idx < activeStepIdx;
              const isCurrent = idx === activeStepIdx;
              return (
                <div
                  key={step.key}
                  className={`p-4 rounded-2xl border transition-all text-center ${
                    isCurrent
                      ? 'bg-[#051A24] text-white border-[#051A24] shadow-md scale-102'
                      : isCompleted
                      ? 'bg-emerald-50 text-emerald-950 border-emerald-200'
                      : 'bg-slate-50 text-slate-400 border-slate-100'
                  }`}
                >
                  <div className="text-2xl mb-2">{step.icon}</div>
                  <h4 className="text-xs font-bold mb-1 leading-tight">{step.label}</h4>
                  <p
                    className={`text-[10px] ${
                      isCurrent
                        ? 'text-slate-300'
                        : isCompleted
                        ? 'text-emerald-800'
                        : 'text-slate-400'
                    }`}
                  >
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Ordered Items Summary */}
          <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-100 space-y-3 mb-6">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200/80 pb-2">
              Order Items ({activeOrder.items.length})
            </h3>
            {activeOrder.items.map((item, i) => (
              <div key={i} className="flex justify-between items-center text-xs">
                <span className="font-semibold text-[#051A24]">
                  {item.quantity}x {item.product.name}
                </span>
                <span className="font-mono text-slate-600">
                  ₹{(item.product.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
            {activeOrder.specialInstructions && (
              <div className="pt-2 border-t border-slate-200 text-xs text-slate-600 italic">
                Note: "{activeOrder.specialInstructions}"
              </div>
            )}
            <div className="flex justify-between items-center pt-2 border-t border-slate-200 text-sm font-bold text-[#051A24]">
              <span>Total Paid</span>
              <span className="text-emerald-700 font-extrabold text-base">
                ₹{activeOrder.total.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="text-center text-xs text-slate-400 font-mono">
            Session Token: {activeOrder.sessionToken} • Placed at {activeOrder.createdAt}
          </div>
        </motion.div>
      </main>

      {/* Realtime Fullscreen Celebration Notification Popup when Order is Ready */}
      <AnimatePresence>
        {showReadyNotification && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6 text-white text-center"
          >
            <motion.div
              initial={{ scale: 0.85, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 30 }}
              className="bg-gradient-to-b from-emerald-950 via-[#051A24] to-[#031118] border border-emerald-500/30 rounded-[40px] p-8 md:p-12 max-w-lg w-full shadow-2xl space-y-6 relative overflow-hidden"
            >
              <div className="w-20 h-20 rounded-full bg-emerald-500 text-[#051A24] mx-auto flex items-center justify-center text-4xl shadow-xl animate-bounce">
                🎉
              </div>

              <div className="space-y-2">
                <span className="bg-emerald-500/20 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full border border-emerald-500/30">
                  REALTIME KITCHEN NOTIFICATION
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-white">
                  Your Order is Ready!
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Please collect your fresh cold-pressed order from the pickup counter.
                </p>
              </div>

              <div className="bg-white/10 rounded-2xl p-4 border border-white/10 text-left font-mono text-xs space-y-1">
                <div className="text-emerald-400 font-bold text-sm">
                  Order #{readyNotificationOrder?.id || activeOrder.id}
                </div>
                <div className="text-slate-300">Table #{tableId}</div>
              </div>

              <button
                onClick={dismissReadyNotification}
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-[#051A24] font-bold text-sm py-4 rounded-full shadow-lg transition-colors cursor-pointer"
              >
                Got It! I'm Collecting
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OrderStatusView;
