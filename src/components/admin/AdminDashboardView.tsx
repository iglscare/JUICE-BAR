import React from 'react';
import { AdminKpiCards } from './AdminKpiCards';
import { AdminAnalyticsRow } from './AdminAnalyticsRow';
import { AdminProductsGrid } from './AdminProductsGrid';
import { Product } from '../../types';
import { AlertTriangle, RefreshCw, Sparkles, ShoppingBag, Package, Plus, QrCode, Tag, Star } from 'lucide-react';

interface AdminDashboardViewProps {
  products: Product[];
  onToggleStock: (productId: string) => void;
  onUpdateProductPrice: (productId: string, newPrice: number) => void;
  onNavigateTab: (tab: string) => void;
  onOpenAddProduct: () => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  products,
  onToggleStock,
  onUpdateProductPrice,
  onNavigateTab,
  onOpenAddProduct,
}) => {
  const outOfStockProducts = products.filter((p) => p.inStock === false);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Low Stock Restock Banner Alert (if any products out of stock) */}
      {outOfStockProducts.length > 0 && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-[24px] p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-600 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm">
                Attention Needed: {outOfStockProducts.length} Product(s) Out of Stock
              </h4>
              <p className="text-xs text-slate-600">
                {outOfStockProducts.map((p) => p.name).join(', ')} currently marked out of stock.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {outOfStockProducts.map((prod) => (
              <button
                key={prod.id}
                type="button"
                onClick={() => onToggleStock(prod.id)}
                className="bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Restock {prod.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 1. Operational KPI Cards */}
      <AdminKpiCards />

      {/* Quick Studio & Kitchen Operations Toolbar */}
      <div className="bg-white rounded-[28px] p-4 sm:p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.04)] flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-serif text-lg font-bold text-slate-900">Kitchen Operations & QR Shortcuts</h3>
          <p className="text-xs text-slate-500">Fast access to kitchen display board, table tokens, and catalog</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onNavigateTab('orders')}
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-full flex items-center gap-2 transition-colors shadow-md cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Kitchen KDS Board</span>
          </button>

          <button
            onClick={() => onNavigateTab('qr_tables')}
            className="bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-bold px-4 py-2.5 rounded-full border border-sky-200/60 flex items-center gap-2 transition-colors cursor-pointer"
          >
            <QrCode className="w-4 h-4 text-sky-600" />
            <span>QR Table Tokens</span>
          </button>

          <button
            onClick={onOpenAddProduct}
            className="bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold px-4 py-2.5 rounded-full border border-slate-200 flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4 text-slate-500" />
            <span>Add Product</span>
          </button>

          <button
            onClick={() => onNavigateTab('coupons')}
            className="bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold px-4 py-2.5 rounded-full border border-amber-200/60 flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Tag className="w-4 h-4 text-amber-600" />
            <span>Promo Coupons</span>
          </button>

          <button
            onClick={() => onNavigateTab('reviews')}
            className="bg-purple-50 hover:bg-purple-100 text-purple-800 text-xs font-bold px-4 py-2.5 rounded-full border border-purple-200/60 flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Star className="w-4 h-4 text-purple-600" />
            <span>Customer Reviews</span>
          </button>
        </div>
      </div>

      {/* 2. Analytics Row */}
      <AdminAnalyticsRow />

      {/* 3. Products Inventory Grid */}
      <AdminProductsGrid
        products={products}
        onToggleStock={onToggleStock}
        onUpdateProductPrice={onUpdateProductPrice}
      />
    </div>
  );
};
export default AdminDashboardView;
