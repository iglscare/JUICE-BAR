import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  QrCode,
  Tag,
  Star,
  Users,
  BarChart3,
  Sparkles,
  Image,
  UserCheck,
  Settings,
  Headphones,
  Shield,
  Store,
  LogOut,
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onCloseMobile?: () => void;
  onReturnToStore?: () => void;
  onLogout?: () => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'orders', label: 'Kitchen Orders', icon: ShoppingBag, badge: '5 LIVE', badgeColor: 'bg-emerald-500 text-white' },
  { id: 'qr_tables', label: 'QR Table Manager', icon: QrCode, badge: 'QR', badgeColor: 'bg-sky-100 text-sky-800' },
  { id: 'catalog', label: 'Product Catalog', icon: Package },
  { id: 'coupons', label: 'Coupons & Promos', icon: Tag },
  { id: 'reviews', label: 'Customer Reviews', icon: Star, badge: '4.9★', badgeColor: 'bg-amber-100 text-amber-900' },
  { id: 'analytics', label: 'Sales Analytics', icon: BarChart3 },
  { id: 'staff', label: 'Staff & Security (RLS)', icon: UserCheck },
  { id: 'settings', label: 'Store Settings', icon: Settings },
];

export const AdminSidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  onCloseMobile,
  onReturnToStore,
  onLogout,
}) => {
  return (
    <aside className="w-full lg:w-[260px] shrink-0 flex flex-col gap-6">
      {/* Floating Navigation Menu List */}
      <div className="bg-white/90 backdrop-blur-md rounded-[28px] p-3 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (onCloseMobile) onCloseMobile();
              }}
              className={`relative flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-semibold transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'text-emerald-700 font-bold bg-emerald-50/80 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute left-0 top-2 bottom-2 w-1 bg-emerald-500 rounded-r-full shadow-[0_0_8px_rgba(16,185,129,0.6)]"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}

              <div className="flex items-center gap-3 truncate">
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </div>

              {item.badge && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                    item.badgeColor || 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {/* Sidebar Divider & Exit Actions */}
        <div className="my-1 border-t border-slate-100" />

        {onReturnToStore && (
          <button
            onClick={() => {
              onReturnToStore();
              if (onCloseMobile) onCloseMobile();
            }}
            className="flex items-center justify-between px-4 py-2.5 rounded-2xl text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Store className="w-4 h-4 text-slate-500" />
              <span>View Storefront</span>
            </div>
            <span className="text-[10px] text-slate-400">↗</span>
          </button>
        )}

        {onLogout && (
          <button
            onClick={() => {
              onLogout();
              if (onCloseMobile) onCloseMobile();
            }}
            className="flex items-center justify-between px-4 py-2.5 rounded-2xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <LogOut className="w-4 h-4 text-rose-500" />
              <span>Log Out Account</span>
            </div>
          </button>
        )}
      </div>

      {/* Bottom Support Callout Card */}
      <div className="bg-white/90 backdrop-blur-md rounded-[28px] p-5 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 text-center">
        <h4 className="text-xs font-bold text-slate-900 mb-1">Kitchen Support</h4>
        <p className="text-[11px] text-slate-500 leading-relaxed mb-4">
          Need hardware or printer assistance?
        </p>
        <button
          type="button"
          onClick={() => alert('Kitchen Operations Support connected!')}
          className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 text-white rounded-full py-2.5 px-4 text-xs font-semibold hover:bg-black transition-colors shadow-md cursor-pointer"
        >
          <Headphones className="w-3.5 h-3.5" />
          <span>Contact Support</span>
        </button>
      </div>
    </aside>
  );
};
export default AdminSidebar;
