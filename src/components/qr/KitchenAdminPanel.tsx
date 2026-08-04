import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChefHat, CheckCircle2, Clock, QrCode, AlertCircle, RefreshCw, Layers, ArrowLeft, ExternalLink } from 'lucide-react';
import { useTableSessionStore, QROrder, OrderStatus } from '../../store/tableSessionStore';

export const KitchenAdminPanel: React.FC = () => {
  const {
    orders,
    updateOrderStatus,
    setActiveView,
    tableId,
    setTableId,
  } = useTableSessionStore();

  const [isQrModalOpen, setIsQrModalOpen] = useState(false);

  const pendingOrders = orders.filter((o) => o.status === 'Pending');
  const preparingOrders = orders.filter((o) => o.status === 'Preparing');
  const readyOrders = orders.filter((o) => o.status === 'Ready');
  const completedOrders = orders.filter((o) => o.status === 'Collected');

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

  return (
    <div className="min-h-screen bg-[#051A24] text-white p-4 md:p-8 flex flex-col">
      {/* Top Header Bar */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800 mb-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveView('menu')}
            aria-label="Return to customer store view"
            className="p-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-2xl md:text-3xl font-extrabold text-white">
                Kitchen Admin Display (KDS)
              </h1>
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> LIVE REALTIME
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Live orders automatically update customer devices on status change. Currently active table: #{tableId}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsQrModalOpen(true)}
            className="bg-emerald-500 hover:bg-emerald-400 text-[#051A24] font-bold text-xs px-5 py-2.5 rounded-full flex items-center gap-2 shadow-lg transition-all cursor-pointer"
          >
            <QrCode className="w-4 h-4" />
            <span>Table QR Simulator (1-30)</span>
          </button>
        </div>
      </header>

      {/* 4 Pipeline Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 flex-1">
        {/* COLUMN 1: PENDING ORDERS */}
        <div className="bg-[#0A2330] rounded-3xl p-5 border border-slate-800/80 flex flex-col">
          <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 font-bold text-amber-400 text-sm">
              <Clock className="w-4 h-4" />
              <span>Pending ({pendingOrders.length})</span>
            </div>
            <span className="bg-amber-500/20 text-amber-300 text-[10px] font-mono px-2 py-0.5 rounded-full">
              NEW
            </span>
          </div>

          <div className="space-y-4 overflow-y-auto flex-1 pr-1">
            {pendingOrders.length === 0 ? (
              <div className="h-40 flex items-center justify-center text-xs text-slate-500 italic text-center">
                No new pending orders
              </div>
            ) : (
              pendingOrders.map((order) => (
                <OrderCard key={order.id} order={order} onStatusChange={handleStatusChange} />
              ))
            )}
          </div>
        </div>

        {/* COLUMN 2: PREPARING */}
        <div className="bg-[#0A2330] rounded-3xl p-5 border border-slate-800/80 flex flex-col">
          <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 font-bold text-sky-400 text-sm">
              <ChefHat className="w-4 h-4" />
              <span>Preparing ({preparingOrders.length})</span>
            </div>
            <span className="bg-sky-500/20 text-sky-300 text-[10px] font-mono px-2 py-0.5 rounded-full">
              IN KITCHEN
            </span>
          </div>

          <div className="space-y-4 overflow-y-auto flex-1 pr-1">
            {preparingOrders.length === 0 ? (
              <div className="h-40 flex items-center justify-center text-xs text-slate-500 italic text-center">
                No items currently preparing
              </div>
            ) : (
              preparingOrders.map((order) => (
                <OrderCard key={order.id} order={order} onStatusChange={handleStatusChange} />
              ))
            )}
          </div>
        </div>

        {/* COLUMN 3: READY FOR PICKUP */}
        <div className="bg-[#0A2330] rounded-3xl p-5 border border-slate-800/80 flex flex-col">
          <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 font-bold text-emerald-400 text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <span>Ready ({readyOrders.length})</span>
            </div>
            <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-mono px-2 py-0.5 rounded-full">
              COUNTER PICKUP
            </span>
          </div>

          <div className="space-y-4 overflow-y-auto flex-1 pr-1">
            {readyOrders.length === 0 ? (
              <div className="h-40 flex items-center justify-center text-xs text-slate-500 italic text-center">
                No orders ready at counter
              </div>
            ) : (
              readyOrders.map((order) => (
                <OrderCard key={order.id} order={order} onStatusChange={handleStatusChange} />
              ))
            )}
          </div>
        </div>

        {/* COLUMN 4: COMPLETED */}
        <div className="bg-[#0A2330] rounded-3xl p-5 border border-slate-800/80 flex flex-col">
          <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2 font-bold text-slate-400 text-sm">
              <Layers className="w-4 h-4" />
              <span>Completed ({completedOrders.length})</span>
            </div>
            <span className="bg-slate-800 text-slate-400 text-[10px] font-mono px-2 py-0.5 rounded-full">
              PAST
            </span>
          </div>

          <div className="space-y-4 overflow-y-auto flex-1 pr-1 opacity-80">
            {completedOrders.length === 0 ? (
              <div className="h-40 flex items-center justify-center text-xs text-slate-500 italic text-center">
                No completed orders yet
              </div>
            ) : (
              completedOrders.map((order) => (
                <OrderCard key={order.id} order={order} onStatusChange={handleStatusChange} />
              ))
            )}
          </div>
        </div>
      </div>

      {/* Table QR Simulator & Switcher Modal */}
      <AnimatePresence>
        {isQrModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0A2330] border border-slate-700 rounded-[32px] p-8 max-w-xl w-full text-white space-y-6 shadow-2xl relative"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-white flex items-center gap-2">
                    <QrCode className="w-5 h-5 text-emerald-400" />
                    <span>Simulate Table QR Scanning</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Select a table number to test automatic table detection and session creation.
                  </p>
                </div>

                <button
                  onClick={() => setIsQrModalOpen(false)}
                  className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-5 sm:grid-cols-6 gap-3 max-h-60 overflow-y-auto p-1">
                {Array.from({ length: 30 }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    onClick={() => {
                      setTableId(num);
                      setIsQrModalOpen(false);
                      setActiveView('landing');
                    }}
                    className={`py-3 rounded-2xl text-xs font-mono font-bold transition-all border cursor-pointer ${
                      tableId === num
                        ? 'bg-emerald-500 text-[#051A24] border-emerald-400 scale-105 shadow-md'
                        : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-emerald-500/50 hover:text-white'
                    }`}
                  >
                    T-{num}
                  </button>
                ))}
              </div>

              <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 text-xs text-slate-300 flex items-center justify-between">
                <span>Selected Active Table: <strong>Table #{tableId}</strong></span>
                <span className="text-emerald-400 font-mono">/table/{tableId}</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Order Card Component for Kitchen Admin
const OrderCard: React.FC<{ order: QROrder; onStatusChange: (id: string, s: OrderStatus) => void }> = ({
  order,
  onStatusChange,
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-sm hover:border-slate-700 transition-all">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
        <div>
          <span className="font-mono text-sm font-extrabold text-white">{order.id}</span>
          <span className="text-[11px] text-slate-400 block font-mono">Session: {order.sessionToken}</span>
        </div>
        <div className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-extrabold font-mono">
          TABLE #{order.tableId}
        </div>
      </div>

      {/* Items */}
      <div className="space-y-1.5 text-xs text-slate-300">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex justify-between items-center">
            <span className="font-semibold text-white">
              {item.quantity}x {item.product.name}
            </span>
            <span className="font-mono text-slate-400">₹{item.product.price * item.quantity}</span>
          </div>
        ))}
      </div>

      {order.specialInstructions && (
        <div className="bg-amber-950/40 border border-amber-500/30 text-amber-300 p-2 rounded-xl text-[11px] italic">
          "{order.specialInstructions}"
        </div>
      )}

      <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
        <span className="text-slate-400 font-mono">{order.createdAt}</span>
        <span className="font-bold text-white">Total: ₹{order.total.toFixed(2)}</span>
      </div>

      {/* Action Buttons */}
      <div className="pt-2 flex items-center gap-2">
        {order.status === 'Pending' && (
          <button
            onClick={() => onStatusChange(order.id, 'Preparing')}
            className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs py-2 rounded-xl transition-all cursor-pointer shadow-sm"
          >
            Accept & Start Preparing
          </button>
        )}

        {order.status === 'Preparing' && (
          <button
            onClick={() => onStatusChange(order.id, 'Ready')}
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs py-2 rounded-xl transition-all cursor-pointer shadow-sm animate-pulse"
          >
            Mark Ready (Notify Customer)
          </button>
        )}

        {order.status === 'Ready' && (
          <button
            onClick={() => onStatusChange(order.id, 'Collected')}
            className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs py-2 rounded-xl transition-all cursor-pointer"
          >
            Mark Handed Over
          </button>
        )}

        {order.status === 'Collected' && (
          <span className="w-full text-center text-xs text-slate-500 font-mono py-1">
            Order Completed
          </span>
        )}
      </div>
    </div>
  );
};

export default KitchenAdminPanel;
