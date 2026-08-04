import React from 'react';
import { ShoppingBag, User as UserIcon, Shield, Menu, X } from 'lucide-react';
import { Button } from './Button';
import { FitnessLogo } from './FitnessLogo';
import { User } from '../types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenLogin: () => void;
  onOpenAdmin: () => void;
  currentUser: User | null;
  onLogout: () => void;
  tableId?: number | null;
}

export const NavbarComponent: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenLogin,
  onOpenAdmin,
  currentUser,
  onLogout,
  tableId,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 transition-all duration-300">
      <div className="max-w-[1320px] mx-auto px-6 h-20 md:h-24 flex items-center justify-between">
        {/* Official Enlarged Circular Brand Logo */}
        <div className="flex items-center gap-4">
          <a href="#" className="flex items-center group py-2">
            <FitnessLogo size="md" />
          </a>
          {tableId && (
            <div className="hidden sm:inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-900 border border-emerald-200/80 px-3.5 py-1.5 rounded-full text-xs font-bold font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Table #{tableId} Assigned</span>
            </div>
          )}
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#051A24]">
          <a href="#" className="hover:text-emerald-600 transition-colors">
            Home
          </a>
          <a href="#catalog" className="hover:text-emerald-600 transition-colors">
            Products
          </a>
          <a href="#pricing" className="hover:text-emerald-600 transition-colors">
            Subscriptions
          </a>
          <a href="#reviews" className="hover:text-emerald-600 transition-colors">
            Reviews
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            aria-label="Open cart"
            className="relative p-3 rounded-full bg-slate-50 hover:bg-slate-100 text-[#051A24] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5.5 h-5.5 rounded-full bg-emerald-600 text-white text-[11px] font-bold flex items-center justify-center shadow-md animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Account / Login */}
          {currentUser ? (
            <div className="hidden sm:flex items-center gap-3">
              <button
                onClick={currentUser.isAdmin ? onOpenAdmin : undefined}
                className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-100 text-xs font-semibold text-[#051A24]"
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>{currentUser.name}</span>
                {currentUser.isAdmin && (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] uppercase font-bold">
                    Admin
                  </span>
                )}
              </button>
              <button
                onClick={onLogout}
                className="text-xs text-slate-500 hover:text-slate-900 underline"
              >
                Log out
              </button>
            </div>
          ) : (
            <Button
              variant="primary"
              onClick={onOpenLogin}
              className="text-xs md:text-sm py-2.5 px-6 md:py-3 md:px-7"
            >
              Sign In
            </Button>
          )}

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#051A24]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-6 py-4 flex flex-col gap-4 text-base font-medium text-[#051A24] animate-fade-in-up">
          <a
            href="#"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:opacity-70"
          >
            Home
          </a>
          <a
            href="#catalog"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:opacity-70"
          >
            Products & Juices
          </a>
          <a
            href="#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:opacity-70"
          >
            Subscriptions
          </a>
          {currentUser?.isAdmin && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="text-left font-semibold text-emerald-700 flex items-center gap-2"
            >
              <Shield className="w-4 h-4" /> Admin Dashboard
            </button>
          )}
          {currentUser ? (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onLogout();
              }}
              className="text-left text-red-600 font-semibold"
            >
              Log out ({currentUser.name})
            </button>
          ) : (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="text-left font-semibold text-[#051A24]"
            >
              Sign In / Register
            </button>
          )}
        </div>
      )}
    </header>
  );
};

export const Navbar = React.memo(NavbarComponent);
export default Navbar;
