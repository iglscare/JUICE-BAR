import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Order, OrderStatus } from '../../types';
import {
  ShoppingBag,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Search,
  Printer,
  ChevronRight,
  RefreshCw,
  Flame,
  Crown,
  QrCode,
  X,
  LayoutGrid,
  Kanban,
  Check,
  BellRing,
  Sparkles,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';

interface AdminOrdersViewProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
}

type ViewMode = 'kds' | 'kanban';
type FilterTab = 'all_active' | 'Received' | 'Accepted' | 'Preparing' | 'Ready for Pickup' | 'Completed';

const STAGES: {
  id: OrderStatus;
  number: string;
  label: string;
  sublabel: string;
  color: string;
  activeBg: string;
  buttonLabel: string;
  nextStatus: OrderStatus;
  buttonColor: string;
  icon: any;
}[] = [
  {
    id: 'Received',
    number: '1',
    label: 'Received',
    sublabel: 'New QR Table Order',
    color: 'border-amber-300 bg-amber-50/60 text-amber-900',
    activeBg: 'bg-amber-500 text-white',
    buttonLabel: '✓ Confirm & Accept Order',
    nextStatus: 'Accepted',
    buttonColor: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20',
    icon: QrCode,
  },
  {
    id: 'Accepted',
    number: '2',
    label: 'Accepted',
    sublabel: 'Queued in Kitchen',
    color: 'border-sky-300 bg-sky-50/60 text-sky-900',
    activeBg: 'bg-sky-500 text-white',
    buttonLabel: '🔥 Start Preparation',
    nextStatus: 'Preparing',
    buttonColor: 'bg-sky-600 hover:bg-sky-700 text-white shadow-sky-600/20',
    icon: Flame,
  },
  {
    id: 'Preparing',
    number: '3',
    label: 'Preparing',
    sublabel: 'Cold-Press & Blending',
    color: 'border-indigo-300 bg-indigo-50/60 text-indigo-900',
    activeBg: 'bg-indigo-500 text-white',
    buttonLabel: '🔔 Mark Ready for Pickup',
    nextStatus: 'Ready for Pickup',
    buttonColor: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/20',
    icon: BellRing,
  },
  {
    id: 'Ready for Pickup',
    number: '4',
    label: 'Ready for Pickup',
    sublabel: 'Customer Notified',
    color: 'border-emerald-300 bg-emerald-50/60 text-emerald-900',
    activeBg: 'bg-emerald-500 text-white',
    buttonLabel: '✅ Mark Order Complete',
    nextStatus: 'Completed',
    buttonColor: 'bg-slate-900 hover:bg-slate-800 text-white shadow-slate-900/20',
    icon: CheckCircle2,
  },
  {
    id: 'Completed',
    number: '5',
    label: 'Completed',
    sublabel: 'Fulfilled & Cleared',
    color: 'border-slate-200 bg-slate-50/60 text-slate-700',
    activeBg: 'bg-slate-400 text-white',
    buttonLabel: 'Fulfilled',
    nextStatus: 'Completed',
    buttonColor: 'bg-slate-200 text-slate-600 cursor-default',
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
  const [activeTab, setActiveTab] = useState<FilterTab>('all_active');
  const [viewMode, setViewMode] = useState<ViewMode>('kds');

  // Count unconfirmed/received orders
  const receivedOrders = orders.filter((o) => o.status === 'Received');
  const activeOrdersCount = orders.filter((o) => o.status !== 'Completed').length;

  const filteredOrders = orders.filter((ord) => {
    const matchesSearch =
      ord.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.tableNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ord.customerName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesPriority = priorityFilter === 'all' || ord.priority === priorityFilter;

    let matchesTab = true;
    if (activeTab === 'all_active') {
      matchesTab = ord.status !== 'Completed';
    } else {
      matchesTab = ord.status === activeTab;
    }

    return matchesSearch && matchesPriority && matchesTab;
  });

  const getStageInfo = (status: OrderStatus) => {
    return STAGES.find((s) => s.id === status) || STAGES[0];
  };

  const handleBulkAcceptReceived = () => {
    receivedOrders.forEach((ord) => {
      onUpdateOrderStatus(ord.id, 'Accepted');
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* 1. Header with Live Status & View Switcher */}
      <div className="bg-white rounded-[28px] p-5 sm:p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h2 className="font-sans text-2xl font-extrabold text-[#051A24] tracking-tight">
              Kitchen Display System (KDS)
            </h2>
            {receivedOrders.length > 0 && (
              <span className="inline-flex items-center gap-1.5 bg-rose-500 text-white text-xs font-extrabold px-3 py-1 rounded-full animate-bounce shadow-md">
                <BellRing className="w-3.5 h-3.5" />
                {receivedOrders.length} NEW ORDER{receivedOrders.length > 1 ? 'S' : ''} TO ACCEPT
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500">
            Touch-optimized kitchen workflow. Confirm new table QR orders, view prep instructions, and advance tickets with one tap.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Quick Bulk Action if New Orders exist */}
          {receivedOrders.length > 0 && (
            <button
              onClick={handleBulkAcceptReceived}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold px-4 py-2.5 rounded-full flex items-center gap-2 shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Accept All New ({receivedOrders.length})</span>
            </button>
          )}

          {/* View Mode Toggle: KDS Tickets vs Kanban Columns */}
          <div className="flex items-center bg-slate-100 p-1 rounded-full border border-slate-200 text-xs font-bold">
            <button
              onClick={() => setViewMode('kds')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                viewMode === 'kds'
                  ? 'bg-white text-slate-900 shadow-xs font-extrabold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>KDS Tickets</span>
            </button>

            <button
              onClick={() => setViewMode('kanban')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                viewMode === 'kanban'
                  ? 'bg-white text-slate-900 shadow-xs font-extrabold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Kanban className="w-4 h-4" />
              <span>Kanban Board</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Filter & Navigation Bar */}
      <div className="bg-white rounded-[24px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col gap-4">
        {/* Stage Tabs Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setActiveTab('all_active')}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'all_active'
                ? 'bg-slate-900 text-white shadow-sm font-extrabold'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <span>All Active Orders</span>
            <span className="bg-slate-700 text-white text-[10px] px-2 py-0.5 rounded-full">
              {activeOrdersCount}
            </span>
          </button>

          {STAGES.map((stage) => {
            const count = orders.filter((o) => o.status === stage.id).length;
            const isSelected = activeTab === stage.id;
            const isReceived = stage.id === 'Received' && count > 0;

            return (
              <button
                key={stage.id}
                onClick={() => setActiveTab(stage.id as FilterTab)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'bg-emerald-600 text-white shadow-md font-extrabold'
                    : isReceived
                    ? 'bg-amber-100 text-amber-900 border border-amber-300 animate-pulse'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <span>{stage.number}. {stage.label}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                    isSelected
                      ? 'bg-emerald-800 text-white'
                      : isReceived
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Priority Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-2 border-t border-slate-100">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by Table Number (e.g. Table #04), Order ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-full pl-10 pr-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="text-xs text-slate-400 font-medium">Filter Priority:</span>
            <button
              onClick={() => setPriorityFilter('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                priorityFilter === 'all' ? 'bg-slate-200 text-slate-900' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              All ({orders.length})
            </button>
            <button
              onClick={() => setPriorityFilter('RUSH')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                priorityFilter === 'RUSH' ? 'bg-rose-500 text-white' : 'text-slate-500 hover:text-rose-600'
              }`}
            >
              <Flame className="w-3.5 h-3.5" /> RUSH
            </button>
            <button
              onClick={() => setPriorityFilter('VIP')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                priorityFilter === 'VIP' ? 'bg-amber-500 text-white' : 'text-slate-500 hover:text-amber-600'
              }`}
            >
              <Crown className="w-3.5 h-3.5" /> VIP
            </button>
          </div>
        </div>
      </div>

      {/* 3. MAIN CONTENT VIEW */}
      {viewMode === 'kds' ? (
        /* ==================== VIEW 1: MINIMALIST TOUCH-FRIENDLY KDS TICKETS ==================== */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredOrders.map((order) => {
            const stageInfo = getStageInfo(order.status);
            const isDelayed = order.elapsedMinutes >= 8 && order.status !== 'Completed';
            const isReceived = order.status === 'Received';
            const currentStageIdx = STAGES.findIndex((st) => st.id === order.status);

            return (
              <motion.div
                key={order.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-white rounded-[24px] border p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-lg transition-all flex flex-col justify-between relative overflow-hidden group ${
                  isReceived
                    ? 'border-amber-300 ring-2 ring-amber-400/20'
                    : isDelayed
                    ? 'border-rose-300 ring-2 ring-rose-500/20'
                    : 'border-slate-200/80'
                }`}
              >
                {/* 1. Sleek Minimalist Ticket Header */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-black bg-slate-900 text-white px-3 py-1 rounded-full">
                        {order.tableNumber || 'Table #01'}
                      </span>

                      {order.priority === 'RUSH' && (
                        <span className="bg-rose-50 text-rose-600 border border-rose-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <Flame className="w-3 h-3" /> RUSH
                        </span>
                      )}
                      {order.priority === 'VIP' && (
                        <span className="bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <Crown className="w-3 h-3" /> VIP
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] font-mono font-bold flex items-center gap-1 ${
                          isDelayed ? 'text-rose-600 animate-pulse' : 'text-slate-400'
                        }`}
                      >
                        <Clock className="w-3 h-3" />
                        {order.elapsedMinutes}m
                      </span>

                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                        title="Print / View Ticket"
                      >
                        <Printer className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Customer Info */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 leading-tight">
                        {order.customerName}
                      </h4>
                      <span className="text-[10px] font-mono text-slate-400">{order.id}</span>
                    </div>

                    <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                      {order.status}
                    </span>
                  </div>

                  {/* 2. Minimalist Items List */}
                  <div className="py-3.5 space-y-2.5">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="text-xs">
                        <div className="flex items-center justify-between font-medium text-slate-800">
                          <span>{item.productName}</span>
                          <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md text-[11px]">
                            x{item.quantity}
                          </span>
                        </div>

                        {/* Minimal Note Callout */}
                        {item.notes && (
                          <div className="mt-1 pl-2.5 border-l-2 border-amber-400 text-[11px] text-amber-900 font-medium bg-amber-50/50 py-1 pr-2 rounded-r-md">
                            <span className="font-bold">Note:</span> "{item.notes}"
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Minimal Progress Bar & Action */}
                <div className="pt-3 border-t border-slate-100 space-y-3">
                  {/* Subtle 4-segment Line Stepper */}
                  <div className="flex items-center gap-1.5 px-0.5">
                    {[0, 1, 2, 3].map((stepIdx) => {
                      const isCompletedStage = currentStageIdx >= stepIdx;
                      return (
                        <div
                          key={stepIdx}
                          onClick={() => onUpdateOrderStatus(order.id, STAGES[stepIdx].id)}
                          className={`flex-1 h-1.5 rounded-full transition-all cursor-pointer ${
                            isCompletedStage ? 'bg-emerald-500' : 'bg-slate-100 hover:bg-slate-200'
                          }`}
                          title={`Set to ${STAGES[stepIdx].label}`}
                        />
                      );
                    })}
                  </div>

                  {/* Primary 1-Tap Action Button */}
                  {order.status !== 'Completed' ? (
                    <button
                      onClick={() => onUpdateOrderStatus(order.id, stageInfo.nextStatus)}
                      className={`w-full text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-98 ${stageInfo.buttonColor}`}
                    >
                      <span>{stageInfo.buttonLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <div className="w-full text-center py-2 text-[11px] font-semibold text-slate-400 bg-slate-50 rounded-xl">
                      ✓ Order Completed
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}

          {filteredOrders.length === 0 && (
            <div className="col-span-full py-16 text-center bg-white rounded-[24px] border border-dashed border-slate-200">
              <CheckCircle2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <h3 className="font-bold text-slate-800 text-sm">No orders found in this view</h3>
              <p className="text-xs text-slate-400 mt-1">Select another stage or clear filters.</p>
            </div>
          )}
        </div>
      ) : (
        /* ==================== VIEW 2: 5-COLUMN KANBAN BOARD ==================== */
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {STAGES.map((stage) => {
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
                      {stage.number}. {stage.label}
                    </h3>
                    <span className="text-[9px] text-slate-500 block">{stage.sublabel}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white text-slate-900 shadow-2xs border border-slate-200">
                    {stageOrders.length}
                  </span>
                </div>

                {/* Orders Column */}
                <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                  {stageOrders.map((order) => (
                    <motion.div
                      key={order.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={`bg-white rounded-2xl p-4 border shadow-sm hover:shadow-md transition-all relative ${
                        order.status === 'Received'
                          ? 'border-amber-400 ring-2 ring-amber-400/20'
                          : order.priority === 'RUSH'
                          ? 'border-rose-300'
                          : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xs font-bold bg-slate-900 text-white px-2.5 py-1 rounded-lg">
                          {order.tableNumber || 'Table #01'}
                        </span>
                        <span className="text-[10px] font-bold text-slate-500 font-mono">
                          {order.elapsedMinutes}m ago
                        </span>
                      </div>

                      <h4 className="font-bold text-xs text-slate-900 truncate mb-1">
                        {order.customerName}
                      </h4>

                      <div className="space-y-1 mb-3">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="text-[11px] text-slate-700 flex justify-between font-medium">
                            <span className="truncate">{item.productName}</span>
                            <span className="font-mono font-bold text-emerald-600">x{item.quantity}</span>
                          </div>
                        ))}
                      </div>

                      {stage.id !== 'Completed' && (
                        <button
                          onClick={() => onUpdateOrderStatus(order.id, stage.nextStatus)}
                          className={`w-full text-[11px] font-extrabold py-2 px-3 rounded-xl shadow-xs flex items-center justify-center gap-1 transition-all cursor-pointer ${stage.buttonColor}`}
                        >
                          <span>{stage.buttonLabel}</span>
                        </button>
                      )}
                    </motion.div>
                  ))}

                  {stageOrders.length === 0 && (
                    <div className="h-36 border border-dashed border-slate-300/80 rounded-2xl flex items-center justify-center text-slate-400 text-xs font-medium text-center p-4">
                      No orders in {stage.label}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 4. ORDER TICKET INSPECTOR MODAL */}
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
                  <span className="font-mono text-xs font-bold text-emerald-600 uppercase tracking-widest block">
                    KITCHEN TICKET INSPECTOR
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-slate-900">
                    {selectedOrder.tableNumber} • Ticket #{selectedOrder.id}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Order Metadata */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-xs space-y-1.5">
                <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
                  Customer & Payment Info
                </span>
                <p className="font-bold text-slate-900 text-sm">{selectedOrder.customerName}</p>
                <p className="text-slate-600">{selectedOrder.customerEmail}</p>
                <div className="flex justify-between items-center pt-1 font-mono text-[11px] text-slate-500">
                  <span>Method: {selectedOrder.paymentMethod || 'Apple Pay (QR Code)'}</span>
                  <span>Elapsed: {selectedOrder.elapsedMinutes} mins ago</span>
                </div>
              </div>

              {/* Items Breakdown */}
              <div className="space-y-2 text-xs">
                <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
                  Items to Prepare
                </span>
                {selectedOrder.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-slate-100 bg-white shadow-xs space-y-1"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-900 text-sm">{item.productName}</span>
                      <span className="font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                        x{item.quantity}
                      </span>
                    </div>

                    {item.notes && (
                      <div className="bg-amber-50 border border-amber-300 p-2 rounded-lg text-rose-900 text-xs font-bold flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>Notes: "{item.notes}"</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-slate-100 font-bold text-sm">
                <span>Total Ticket Value:</span>
                <span className="font-mono text-emerald-600 text-base">
                  ₹{selectedOrder.totalAmount.toFixed(2)}
                </span>
              </div>

              {/* Direct Stage Selector */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block">
                  Set Order Stage Directly:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {STAGES.map((st) => (
                    <button
                      key={st.id}
                      onClick={() => {
                        onUpdateOrderStatus(selectedOrder.id, st.id);
                        setSelectedOrder((prev) => (prev ? { ...prev, status: st.id } : null));
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border flex items-center justify-between transition-all cursor-pointer ${
                        selectedOrder.status === st.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span>{st.number}. {st.label}</span>
                      {selectedOrder.status === st.id && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => alert(`Printing Kitchen Ticket for ${selectedOrder.tableNumber}...`)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-3 rounded-full transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Ticket</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedOrder(null)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 rounded-full transition-colors shadow-md cursor-pointer"
                >
                  <span>Done</span>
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
