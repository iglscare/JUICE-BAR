import React from 'react';
import { Search, Bell, Plus, Menu, ArrowLeft } from 'lucide-react';
import { User } from '../../types';

interface AdminHeaderProps {
  onOpenSearch: () => void;
  onOpenNotifications: () => void;
  onOpenQuickAction: () => void;
  onReturnToStore: () => void;
  onToggleMobileSidebar: () => void;
  currentUser: User | null;
  unreadCount: number;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  onOpenSearch,
  onOpenNotifications,
  onOpenQuickAction,
  onReturnToStore,
  onToggleMobileSidebar,
  currentUser,
  unreadCount,
}) => {
  const currentDateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <header className="bg-white/90 backdrop-blur-md rounded-[28px] p-4 sm:p-5 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 mb-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 sticky top-4 z-30">
      <div className="flex items-center justify-between w-full lg:w-auto">
        <div className="flex items-center gap-3">
          {/* Mobile Sidebar Toggle Button */}
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="lg:hidden p-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            aria-label="Toggle navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="font-sans text-2xl sm:text-3xl font-extrabold text-[#051A24] tracking-tight">
                Welcome back, {currentUser?.name || 'Viktor Oddy'} 👋
              </h1>
              <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-200/80 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                PRO STUDIO
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-500 mt-1 flex items-center gap-1.5 font-sans">
              <span>{currentDateStr}</span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-700">Fitness Juice Bar Studio Operations</span>
            </p>
          </div>

        </div>

        {/* Back to Store mobile link */}
        <button
          type="button"
          onClick={onReturnToStore}
          className="lg:hidden p-2 rounded-2xl bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Store</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
        {/* Quick Search trigger */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="relative flex-1 sm:w-64 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full pl-10 pr-4 py-2 text-xs text-left text-slate-500 transition-colors flex items-center justify-between cursor-pointer"
        >
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <span>Quick Search...</span>
          <kbd className="hidden sm:inline-block bg-white border border-slate-200 px-1.5 py-0.5 rounded text-[10px] font-mono text-slate-400">
            ⌘K
          </kbd>
        </button>

        {/* Notification Bell with Badge */}
        <button
          type="button"
          onClick={onOpenNotifications}
          className="relative p-2.5 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 transition-colors cursor-pointer"
          aria-label="View notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse shadow-sm">
              {unreadCount}
            </span>
          )}
        </button>

        {/* Admin Profile Pill */}
        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200">
          <img
            src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'}
            alt="Admin Avatar"
            className="w-7 h-7 rounded-full object-cover border border-emerald-500"
          />
          <div className="hidden sm:block text-left">
            <span className="text-xs font-bold text-slate-900 block leading-none">
              {currentUser?.name || 'Viktor Oddy'}
            </span>
            <span className="text-[9px] font-mono text-emerald-600">Super Admin</span>
          </div>
        </div>

        {/* Action Button: New Item / Back to store */}
        <button
          type="button"
          onClick={onOpenQuickAction}
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-md transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Quick Actions</span>
        </button>

        <button
          type="button"
          onClick={onReturnToStore}
          className="hidden lg:inline-flex items-center gap-1.5 bg-slate-900 hover:bg-black text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-md transition-all cursor-pointer"
        >
          <span>Live Store</span>
        </button>
      </div>
    </header>
  );
};
export default AdminHeader;
