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
  Shield
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onCloseMobile?: () => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'orders', label: 'Kitchen Orders', icon: ShoppingBag, badge: '5 LIVE', badgeColor: 'bg-emerald-500 text-white' },
  { id: 'qr_tables', label: 'QR Table Manager', icon: QrCode, badge: 'QR', badgeColor: 'bg-sky-100 text-sky-800' },
  { id: 'catalog', label: 'Product CMS', icon: Package },
  { id: 'coupons', label: 'Coupons & Promos', icon: Tag },
  { id: 'reviews', label: 'Customer Reviews', icon: Star, badge: '4.9★', badgeColor: 'bg-amber-100 text-amber-900' },
  { id: 'homepage_builder', label: 'Homepage Builder', icon: Sparkles, badge: 'CMS', badgeColor: 'bg-purple-100 text-purple-800' },
  { id: 'customers', label: 'Customers & VIPs', icon: Users },
  { id: 'media_library', label: 'Media Library', icon: Image },
  { id: 'analytics', label: 'Sales Analytics', icon: BarChart3 },
  { id: 'staff', label: 'Staff & Security (RLS)', icon: UserCheck },
  { id: 'settings', label: 'Store Settings', icon: Settings },
];

export const AdminSidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onCloseMobile }) => {
  return (
    <aside className="w-full lg:w-[260px] shrink-0 flex flex-col gap-6">
      {/* Top Dark Branding Card */}
      <div className="bg-[#08151D] text-white p-5 rounded-[24px] shadow-lg border border-slate-800/80 relative overflow-hidden">
        <div className="flex items-center gap-3.5 mb-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase text-slate-400 block tracking-wider">
              Smart QR Ordering
            </span>
            <h2 className="font-serif text-lg font-bold text-white leading-none">
              Kitchen Admin
            </h2>
          </div>
        </div>

        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-300">
          <span>FITNESS JUICE BAR</span>
          <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            LIVE KITCHEN
          </span>
        </div>
      </div>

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
