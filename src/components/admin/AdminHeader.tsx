import React from 'react';
import { Search, Bell, Plus, Menu, ArrowLeft, LogOut, Store, Sparkles, ExternalLink } from 'lucide-react';
import { User } from '../../types';
import { FitnessLogo } from '../FitnessLogo';

interface AdminHeaderProps {
  onOpenSearch: () => void;
  onOpenNotifications: () => void;
  onOpenQuickAction: () => void;
  onReturnToStore: () => void;
  onToggleMobileSidebar: () => void;
  currentUser: User | null;
  unreadCount: number;
  isStoreOpen?: boolean;
  onToggleStoreStatus?: () => void;
  onLogout?: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  onOpenSearch,
  onOpenNotifications,
  onOpenQuickAction,
  onReturnToStore,
  onToggleMobileSidebar,
  currentUser,
  unreadCount,
  isStoreOpen = true,
  onToggleStoreStatus,
  onLogout,
}) => {
  return (
    <header className="bg-white/80 backdrop-blur-xl rounded-[28px] p-3.5 sm:p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-200/80 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 sticky top-4 z-30 transition-all duration-300">
      {/* Left Anchor: Mobile Menu Toggle + Fitness Logo & Status */}
      <div className="flex items-center justify-between w-full md:w-auto gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="lg:hidden p-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            aria-label="Toggle navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div
            onClick={onReturnToStore}
            className="flex items-center gap-3 cursor-pointer group select-none"
            title="View Storefront"
          >
            <FitnessLogo size="sm" showText={false} />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-sans font-black text-sm text-[#051A24] tracking-wider uppercase">
                  FITNESS JUICE BAR
                </span>
                <span className="bg-emerald-50 text-emerald-800 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-emerald-200/80 shadow-2xs">
                  ADMIN
                </span>
              </div>
              <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Live Kitchen Sync
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Quick Action Link */}
        <button
          type="button"
          onClick={onReturnToStore}
          className="md:hidden p-2 rounded-2xl bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center gap-1 cursor-pointer"
        >
          <Store className="w-4 h-4" />
          <span>Store ↗</span>
        </button>
      </div>

      {/* Center Search Bar */}
      <div className="w-full md:w-72 lg:w-80">
        <button
          type="button"
          onClick={onOpenSearch}
          className="w-full bg-slate-100/80 hover:bg-slate-100 border border-slate-200/80 rounded-full pl-10 pr-4 py-2 text-xs text-left text-slate-500 transition-all flex items-center justify-between cursor-pointer group shadow-2xs"
        >
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-slate-600 transition-colors" />
          <span className="truncate">Search orders, tables, catalog...</span>
          <kbd className="hidden sm:inline-block bg-white border border-slate-200 px-1.5 py-0.5 rounded text-[10px] font-mono text-slate-400 shadow-2xs">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right Controls: Store Status + Actions + Notifications + Profile & Logout */}
      <div className="flex items-center gap-2.5 w-full md:w-auto justify-end overflow-x-auto">
        {/* Store Open / Close Toggle Button */}
        <button
          type="button"
          onClick={onToggleStoreStatus ? onToggleStoreStatus : onReturnToStore}
          className={`inline-flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-full shadow-2xs transition-all cursor-pointer border ${
            isStoreOpen
              ? 'bg-slate-900 hover:bg-black text-white border-slate-800'
              : 'bg-rose-950 hover:bg-rose-900 text-rose-100 border-rose-500/40 animate-pulse'
          }`}
          title={isStoreOpen ? 'Click to Close Store' : 'Click to Re-Open Store'}
        >
          <span className={`w-2 h-2 rounded-full ${isStoreOpen ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
          <span>{isStoreOpen ? 'Store: OPEN' : 'CLOSED'}</span>
        </button>

        {/* Quick Action Button */}
        <button
          type="button"
          onClick={onOpenQuickAction}
          className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold px-3.5 py-2 rounded-full shadow-md shadow-emerald-600/15 transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Quick Actions</span>
        </button>

        {/* Notification Bell */}
        <button
          type="button"
          onClick={onOpenNotifications}
          className="relative p-2.5 rounded-full bg-slate-100/80 hover:bg-slate-200/80 border border-slate-200/80 text-slate-700 transition-colors cursor-pointer shrink-0"
          aria-label="View notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 ring-2 ring-white"></span>
            </span>
          )}
        </button>

        {/* Vertical Divider */}
        <div className="h-6 w-px bg-slate-200 mx-0.5 hidden sm:block" />

        {/* Admin Profile & Exit Links Group */}
        <div className="flex items-center gap-2 bg-slate-100/80 p-1 rounded-full border border-slate-200/80">
          <div className="flex items-center gap-2 pl-2 pr-1">
            <img
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
              alt="Admin Avatar"
              className="w-6 h-6 rounded-full object-cover ring-2 ring-emerald-500/40"
            />
            <span className="text-xs font-bold text-slate-900 hidden lg:inline-block max-w-[90px] truncate">
              {currentUser?.name?.split(' ')[0] || 'Viktor'}
            </span>
          </div>

          {/* View Storefront Link */}
          <button
            type="button"
            onClick={onReturnToStore}
            className="p-1.5 rounded-full bg-white hover:bg-slate-200 text-slate-700 transition-colors shadow-2xs cursor-pointer"
            title="Return to Storefront Website"
          >
            <Store className="w-3.5 h-3.5" />
          </button>

          {/* Log Out Button */}
          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="p-1.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors cursor-pointer"
              title="Log out of Admin"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
export default AdminHeader;
