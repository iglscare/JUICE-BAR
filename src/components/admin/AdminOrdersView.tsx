import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Order, OrderStatus } from '../../types';
import {
  ShoppingBag,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Search,
  Filter,
  Eye,
  Printer,
  ChevronRight,
  RefreshCw,
  Flame,
  Crown,
  QrCode,
  X
} from 'lucide-react';

interface AdminOrdersViewProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
}

const kitchenPipelineStages: {
  id: OrderStatus;
  label: string;
  sublabel: string;
  color: string;
  badge: string;
  icon: any;
}[] = [
  {
    id: 'Received',
    label: '1. Received',
    sublabel: 'New QR Table Order',
    color: 'border-amber-200 bg-amber-50/50',
    badge: 'bg-amber-100 text-amber-900',
    icon: QrCode,
  },
  {
    id: 'Accepted',
    label: '2. Accepted',
    sublabel: 'Queued in Kitchen',
    color: 'border-sky-200 bg-sky-50/50',
    badge: 'bg-sky-100 text-sky-900',
    icon: CheckCircle2,
  },
  {
    id: 'Preparing',
    label: '3. Preparing',
    sublabel: 'Cold-Press & Blending',
    color: 'border-indigo-200 bg-indigo-50/50',
    badge: 'bg-indigo-100 text-indigo-900',
    icon: Flame,
  },
  {
    id: 'Ready for Pickup',
    label: '4. Ready for Pickup',
    sublabel: 'Customer Notified',
    color: 'border-emerald-200 bg-emerald-50/50',
    badge: 'bg-emerald-100 text-emerald-900',
    icon: CheckCircle2,
  },
  {
    id: 'Completed',
    label: '5. Completed',
    sublabel: 'Fulfilled & Cleared',
    color: 'border-slate-200 bg-slate-50/50',
    badge: 'bg-slate-200 text-slate-700',
    icon: CheckCircle2,
  },
];

export const AdminOrdersView: React.FC<AdminOrdersViewProps> = ({
  orders,
  onUpdateOrderStatus,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'RUSH' | 'VIP'>('all');

  const filteredOrders = orders.filter((ord) => {
    const matchesSearch =
      ord.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.tableNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.customerName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPriority =
      priorityFilter === 'all' || ord.priority === priorityFilter;

    return matchesSearch && matchesPriority;
  });

  const getNextStage = (current: OrderStatus): OrderStatus => {
    switch (current) {
      case 'Received':
        return 'Accepted';
      case 'Accepted':
        return 'Preparing';
      case 'Preparing':
        return 'Ready for Pickup';
      case 'Ready for Pickup':
        return 'Completed';
      case 'Completed':
        return 'Completed';
      default:
        return 'Received';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Kitchen Header */}
      <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-sans text-2xl font-extrabold text-[#051A24] tracking-tight">
              Kitchen Operations & QR Order Board
            </h2>
            <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-200/80 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              SUPABASE REALTIME
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Real-time kitchen order queue. Track table QR orders, elapsed wait time, priority, and send live customer notifications.
          </p>
        </div>

        {/* Priority Filter */}
        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-full border border-slate-200 text-xs font-bold">
          <button
            onClick={() => setPriorityFilter('all')}
            className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${
              priorityFilter === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'
            }`}
          >
            All Orders ({orders.length})
          </button>
          <button
            onClick={() => setPriorityFilter('RUSH')}
            className={`px-3 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1 ${
              priorityFilter === 'RUSH' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-500'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>RUSH Only</span>
          </button>
          <button
            onClick={() => setPriorityFilter('VIP')}
            className={`px-3 py-1.5 rounded-full transition-all cursor-pointer flex items-center gap-1 ${
              priorityFilter === 'VIP' ? 'bg-amber-500 text-white shadow-sm' : 'text-slate-500'
            }`}
          >
            <Crown className="w-3.5 h-3.5" />
            <span>VIP Only</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-[24px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by Table Number (e.g. Table #04), Order ID, or Customer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-full pl-10 pr-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <span className="text-xs text-slate-400 font-mono hidden md:inline-block">
          ⚡ Orders update automatically via Supabase Realtime WebSocket
        </span>
      </div>

      {/* 5-COLUMN KITCHEN KANBAN BOARD */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {kitchenPipelineStages.map((stage) => {
          const stageOrders = filteredOrders.filter((ord) => ord.status === stage.id);

          return (
            <div
              key={stage.id}
              className={`rounded-[24px] p-4 border ${stage.color} flex flex-col min-h-[520px]`}
            >
              {/* Stage Header */}
              <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-200/60">
                <div>
                  <h3 className="font-serif text-xs font-bold text-slate-900">
                    {stage.label}
                  </h3>
                  <span className="text-[9px] text-slate-500 block">{stage.sublabel}</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${stage.badge}`}>
                  {stageOrders.length}
                </span>
              </div>

              {/* Orders Stack */}
              <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                {stageOrders.map((order) => (
                  <motion.div
                    key={order.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`bg-white rounded-2xl p-4 border shadow-sm hover:shadow-md transition-all cursor-pointer relative ${
                      order.priority === 'RUSH'
                        ? 'border-rose-300 ring-2 ring-rose-500/20'
                        : order.priority === 'VIP'
                        ? 'border-amber-300 ring-2 ring-amber-500/20'
                        : 'border-slate-200/80'
                    }`}
                    onClick={() => setSelectedOrder(order)}
                  >
                    {/* Top Row: Table # Badge + Priority & Elapsed Timer */}
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-bold bg-slate-900 text-white px-2.5 py-1 rounded-lg">
                        {order.tableNumber || 'Table #01'}
                      </span>

                      <div className="flex items-center gap-1.5">
                        {order.priority === 'RUSH' && (
                          <span className="bg-rose-500 text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 shadow-sm">
                            <Flame className="w-3 h-3" /> RUSH
                          </span>
                        )}
                        {order.priority === 'VIP' && (
                          <span className="bg-amber-400 text-black text-[9px] font-mono font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 shadow-sm">
                            <Crown className="w-3 h-3" /> VIP
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2 font-mono">
                      <span>{order.id}</span>
                      <span className="flex items-center gap-1 font-bold text-amber-600">
                        <Clock className="w-3 h-3" /> {order.elapsedMinutes}m ago
                      </span>
                    </div>

                    <h4 className="font-bold text-xs text-slate-900 truncate mb-1">
                      {order.customerName}
                    </h4>

                    {/* Order Items Breakdown */}
                    <div className="space-y-1.5 mb-3">
                      {order.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-slate-50 p-2 rounded-xl border border-slate-100 text-[11px] space-y-0.5"
                        >
                          <div className="flex justify-between font-bold text-slate-900">
                            <span>{item.productName}</span>
                            <span className="font-mono text-emerald-600">x{item.quantity}</span>
                          </div>
                          {item.notes && (
                            <span className="text-[10px] text-rose-600 italic block font-medium">
                              Note: "{item.notes}"
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Quick Action advance button */}
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-slate-900">
                        ₹{order.totalAmount.toFixed(2)}
                      </span>

                      {order.status !== 'Completed' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onUpdateOrderStatus(order.id, getNextStage(order.status));
                          }}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm transition-colors cursor-pointer"
                        >
                          <span>Advance →</span>
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}

                {stageOrders.length === 0 && (
                  <div className="h-36 border border-dashed border-slate-300 rounded-2xl flex items-center justify-center text-slate-400 text-xs font-medium text-center p-4">
                    No orders in this stage
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ORDER INSPECTOR DRAWER */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-6 sm:p-8 max-w-lg w-full border border-slate-100 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="font-mono text-xs font-bold text-emerald-600 uppercase">
                    KITCHEN TICKET INSPECTOR
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-slate-900">
                    {selectedOrder.tableNumber} • {selectedOrder.id}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Order Info */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-xs space-y-1">
                <span className="text-[10px] font-mono uppercase text-slate-400">Customer & Location</span>
                <p className="font-bold text-slate-900">{selectedOrder.customerName}</p>
                <p className="text-slate-600">{selectedOrder.customerEmail}</p>
                <p className="text-slate-500 mt-2 font-mono">
                  📱 Payment: {selectedOrder.paymentMethod || 'Apple Pay (QR Scanned)'}
                </p>
                <p className="text-slate-500 font-mono">
                  ⏱ Elapsed: {selectedOrder.elapsedMinutes} mins ago ({selectedOrder.time})
                </p>
              </div>

              {/* Items Breakdown */}
              <div className="space-y-2 text-xs">
                <span className="text-[10px] font-mono uppercase text-slate-400">Items Ordered</span>
                {selectedOrder.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center bg-white p-3 rounded-xl border border-slate-100 shadow-sm"
                  >
                    <div>
                      <span className="font-bold text-slate-900 block">{item.productName}</span>
                      {item.notes && (
                        <span className="text-[10px] text-rose-600 font-bold block">
                          Notes: {item.notes}
                        </span>
                      )}
                    </div>
                    <span className="font-mono font-bold text-slate-900">
                      x{item.quantity} (₹{((item.price || 8.99) * item.quantity).toFixed(2)})
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-slate-100 font-bold text-sm">
                <span>Total Amount:</span>
                <span className="font-mono text-emerald-600">
                  ₹{selectedOrder.totalAmount.toFixed(2)}
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => alert(`Printing Kitchen Order Ticket for ${selectedOrder.tableNumber}...`)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-3 rounded-full transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Ticket</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onUpdateOrderStatus(selectedOrder.id, getNextStage(selectedOrder.status));
                    setSelectedOrder(null);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 rounded-full transition-colors shadow-md cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Advance Status</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default AdminOrdersView;
