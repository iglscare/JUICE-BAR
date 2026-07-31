import React, { useState } from 'react';
import { X, DollarSign, Users, Package, Star, Edit3, Check, Plus, Shield, RefreshCw } from 'lucide-react';
import { Product, Order } from '../types';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onUpdateProductPrice: (productId: string, newPrice: number) => void;
  onToggleStock: (productId: string) => void;
}

const mockOrders: Order[] = [
  {
    id: 'ORD-9821',
    customerName: 'Marcus Anderson',
    customerEmail: 'marcus@datastorage.io',
    items: [
      { productName: 'Pineapple Sriracha Elixir', quantity: 6 },
      { productName: 'Max Cacao Protein Shake', quantity: 6 },
    ],
    totalAmount: 156.00,
    status: 'Processing',
    date: '2026-07-29',
  },
  {
    id: 'ORD-9820',
    customerName: 'Alex Wu',
    customerEmail: 'alex@nexgate.co',
    items: [{ productName: 'Wild Strawberry Matcha', quantity: 12 }],
    totalAmount: 156.00,
    status: 'Shipped',
    date: '2026-07-29',
  },
  {
    id: 'ORD-9819',
    customerName: 'Rachel Foster',
    customerEmail: 'rachel@nexuslabs.ai',
    items: [
      { productName: 'Dark Cherry Adaptogen', quantity: 4 },
      { productName: 'Habanero Ginger Nitro', quantity: 4 },
    ],
    totalAmount: 104.00,
    status: 'Delivered',
    date: '2026-07-28',
  },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  products,
  onUpdateProductPrice,
  onToggleStock,
}) => {
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [tempPrice, setTempPrice] = useState<string>('');
  const [ordersList, setOrdersList] = useState<Order[]>(mockOrders);

  if (!isOpen) return null;

  const handleStartEditPrice = (product: Product) => {
    setEditingPriceId(product.id);
    setTempPrice(product.price.toString());
  };

  const handleSavePrice = (productId: string) => {
    const parsed = parseFloat(tempPrice);
    if (!isNaN(parsed) && parsed > 0) {
      onUpdateProductPrice(productId, parsed);
    }
    setEditingPriceId(null);
  };

  const handleCycleOrderStatus = (orderId: string) => {
    setOrdersList((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          const nextStatus: Order['status'] =
            ord.status === 'Processing'
              ? 'Shipped'
              : ord.status === 'Shipped'
              ? 'Delivered'
              : 'Processing';
          return { ...ord, status: nextStatus };
        }
        return ord;
      })
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in-up">
      <div className="bg-white rounded-[32px] md:rounded-[40px] shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden border border-slate-100">
        {/* Header */}
        <div className="bg-black text-white px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-emerald-400" />
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-white">
                Studio Admin Control
              </h2>
              <p className="text-xs text-slate-300 font-mono mt-0.5">
                Manage Live Product Pricing, Stock Levels & Daily Batch Orders
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close admin dashboard"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 px-8 bg-white">
          <button
            onClick={() => setActiveTab('products')}
            className={`py-4 px-4 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'products'
                ? 'border-black text-black'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Product & Inventory ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`py-4 px-4 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'orders'
                ? 'border-black text-black'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Customer Orders ({ordersList.length})
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50/50">
          {activeTab === 'products' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-black">
                  Juice & Elixir Catalog
                </h3>
                <span className="text-xs text-slate-500 font-mono">
                  Click price to edit • Toggle stock status
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={product.imageUrl || 'https://images.unsplash.com/photo-1546173159-315724a31696?w=200'}
                        alt={product.name}
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1622597467836-f3285f2131b7?w=200';
                        }}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div>
                        <h4 className="font-bold text-sm text-black">
                          {product.name}
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {product.specs.protein} • {product.specs.calories} kcal
                        </p>

                        <div className="mt-2 flex items-center gap-2">
                          {/* Stock Toggle */}
                          <button
                            onClick={() => onToggleStock(product.id)}
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase transition-colors ${
                              product.inStock !== false
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {product.inStock !== false ? 'In Stock' : 'Out of Stock'}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Price editor */}
                    <div className="text-right shrink-0">
                      {editingPriceId === product.id ? (
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            step="0.5"
                            value={tempPrice}
                            onChange={(e) => setTempPrice(e.target.value)}
                            className="w-20 px-2 py-1 border border-slate-300 rounded text-sm text-black font-bold"
                          />
                          <button
                            onClick={() => handleSavePrice(product.id)}
                            className="p-1 rounded bg-emerald-600 text-white"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleStartEditPrice(product)}
                          className="group flex items-center justify-end gap-1.5 text-base font-bold text-black hover:text-emerald-600 transition-colors"
                        >
                          <span>${product.price.toFixed(2)}</span>
                          <Edit3 className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold text-black">
                  Recent Customer Orders
                </h3>
                <span className="text-xs text-slate-500 font-mono">
                  Click status pill to cycle order state
                </span>
              </div>

              {ordersList.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between md:items-center gap-4"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-slate-400">
                        {ord.id}
                      </span>
                      <h4 className="font-semibold text-sm text-black">
                        {ord.customerName}
                      </h4>
                      <span className="text-xs text-slate-400">
                        ({ord.customerEmail})
                      </span>
                    </div>

                    <div className="text-xs text-slate-600 mt-2 flex flex-wrap gap-2">
                      {ord.items.map((it, idx) => (
                        <span
                          key={idx}
                          className="bg-slate-100 px-2 py-1 rounded text-slate-700 font-medium"
                        >
                          {it.quantity}x {it.productName}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-base font-bold text-black">
                      ${ord.totalAmount.toFixed(2)}
                    </span>

                    <button
                      onClick={() => handleCycleOrderStatus(ord.id)}
                      className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                        ord.status === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : ord.status === 'Shipped'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>{ord.status}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default AdminDashboard;
