import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Package, ShoppingBag, Users, ChevronRight } from 'lucide-react';
import { Product, Order, Customer } from '../../types';

interface AdminQuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  orders: Order[];
  customers: Customer[];
  onSelectTab: (tab: string) => void;
}

export const AdminQuickSearchModal: React.FC<AdminQuickSearchModalProps> = ({
  isOpen,
  onClose,
  products,
  orders,
  customers,
  onSelectTab,
}) => {
  const [query, setQuery] = useState('');

  // Handle Cmd+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open search modal (via parent prop if passed or state)
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matchedProducts = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );
  const matchedOrders = orders.filter(
    (o) =>
      o.id.toLowerCase().includes(query.toLowerCase()) ||
      o.customerName.toLowerCase().includes(query.toLowerCase())
  );
  const matchedCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="bg-white rounded-[28px] shadow-2xl max-w-xl w-full border border-slate-100 overflow-hidden"
      >
        {/* Search Input Bar */}
        <div className="relative border-b border-slate-100 p-4 flex items-center">
          <Search className="w-5 h-5 absolute left-5 text-slate-400" />
          <input
            type="text"
            autoFocus
            placeholder="Search juices, order IDs, or customer names (Cmd + K)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent pl-10 pr-10 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-4 text-xs">
          {/* Products Section */}
          {matchedProducts.length > 0 && (
            <div>
              <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block mb-2">
                Juice Catalog Products ({matchedProducts.length})
              </span>
              <div className="space-y-1">
                {matchedProducts.slice(0, 3).map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onSelectTab('catalog');
                      onClose();
                    }}
                    className="p-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <Package className="w-4 h-4 text-emerald-600" />
                      <span className="font-bold text-slate-900">{p.name}</span>
                    </div>
                    <span className="font-mono text-slate-500 font-bold">₹{p.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Orders Section */}
          {matchedOrders.length > 0 && (
            <div>
              <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block mb-2">
                Customer Orders ({matchedOrders.length})
              </span>
              <div className="space-y-1">
                {matchedOrders.slice(0, 3).map((o) => (
                  <div
                    key={o.id}
                    onClick={() => {
                      onSelectTab('orders');
                      onClose();
                    }}
                    className="p-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <ShoppingBag className="w-4 h-4 text-sky-600" />
                      <div>
                        <span className="font-mono font-bold text-slate-900 mr-2">{o.id}</span>
                        <span className="text-slate-600">{o.customerName}</span>
                      </div>
                    </div>
                    <span className="bg-slate-100 px-2 py-0.5 rounded-full text-[10px] font-bold">
                      {o.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Customers Section */}
          {matchedCustomers.length > 0 && (
            <div>
              <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block mb-2">
                Customers ({matchedCustomers.length})
              </span>
              <div className="space-y-1">
                {matchedCustomers.slice(0, 3).map((c) => (
                  <div
                    key={c.id}
                    onClick={() => {
                      onSelectTab('customers');
                      onClose();
                    }}
                    className="p-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <Users className="w-4 h-4 text-purple-600" />
                      <div>
                        <span className="font-bold text-slate-900 block">{c.name}</span>
                        <span className="text-slate-400 text-[10px]">{c.email}</span>
                      </div>
                    </div>
                    <span className="font-mono text-emerald-600 font-bold">₹{c.totalSpent}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {query && matchedProducts.length === 0 && matchedOrders.length === 0 && matchedCustomers.length === 0 && (
            <div className="py-8 text-center text-slate-400">
              No results found matching "{query}"
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
export default AdminQuickSearchModal;
