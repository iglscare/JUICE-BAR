import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, User as UserIcon, Shield, Menu, X, Package, Search, BookOpen, Sparkles } from 'lucide-react';
import { Button } from './Button';
import { FitnessLogo } from './FitnessLogo';
import { User, Product } from '../types';
import { PRODUCTS_DATA } from '../data/products';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenLogin: () => void;
  onOpenAdmin: () => void;
  onNavigatePage?: (page: 'store' | 'products' | 'admin') => void;
  currentPage?: string;
  currentUser: User | null;
  onLogout: () => void;
  tableId?: number | null;
  onOpenMagazine?: () => void;
}

export const NavbarComponent: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenLogin,
  onOpenAdmin,
  onNavigatePage,
  currentPage = 'store',
  currentUser,
  onLogout,
  tableId,
  onOpenMagazine,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Close search suggestions on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = searchQuery.trim()
    ? PRODUCTS_DATA.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.subtext.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSelectSearchResult = (product: Product) => {
    setSearchQuery('');
    setIsSearchOpen(false);
    setMobileSearchOpen(false);
    handleNavClick('store', 'catalog');
  };

  // Real-time Scroll Spy Listener for storefront sections
  useEffect(() => {
    if (currentPage !== 'store') {
      setActiveSection(currentPage);
      return;
    }

    const handleScroll = () => {
      const scrollPos = window.scrollY + 220; // Offset for sticky header & spacing

      const catalogEl = document.getElementById('catalog');
      const pricingEl = document.getElementById('pricing');
      const reviewsEl = document.getElementById('reviews');

      if (reviewsEl && scrollPos >= reviewsEl.offsetTop) {
        setActiveSection('reviews');
      } else if (pricingEl && scrollPos >= pricingEl.offsetTop) {
        setActiveSection('pricing');
      } else if (catalogEl && scrollPos >= catalogEl.offsetTop) {
        setActiveSection('catalog');
      } else {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const handleNavClick = (page: 'store' | 'products' | 'admin', anchorId?: string) => {
    if (page === 'products') {
      if (onNavigatePage) onNavigatePage('products');
      window.location.hash = '#products';
    } else if (page === 'admin') {
      if (onNavigatePage) onNavigatePage('admin');
      window.location.hash = '#admin';
    } else {
      if (currentPage !== 'store' && onNavigatePage) {
        onNavigatePage('store');
      }
      if (anchorId) {
        window.location.hash = `#${anchorId}`;
        setTimeout(() => {
          const el = document.getElementById(anchorId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 transition-all duration-300">
      <div className="max-w-[1320px] mx-auto px-6 h-20 md:h-24 flex items-center justify-between">
        {/* Official Enlarged Circular Brand Logo */}
        <div className="flex items-center gap-4">
          <button onClick={() => handleNavClick('store')} className="flex items-center group py-2 cursor-pointer text-left">
            <FitnessLogo size="md" />
          </button>
          {tableId && (
            <div className="hidden sm:inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-900 border border-emerald-200/80 px-3.5 py-1.5 rounded-full text-xs font-bold font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Table #{tableId} Assigned</span>
            </div>
          )}
        </div>

        {/* Desktop Navigation Links with Scroll Spy Active Indicator */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#051A24]">
          <button
            onClick={() => handleNavClick('store')}
            className={`transition-all duration-300 cursor-pointer ${
              activeSection === 'home' && currentPage === 'store'
                ? 'text-emerald-600 font-bold border-b-2 border-emerald-600 pb-1'
                : 'hover:text-emerald-600 text-slate-700'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('store', 'catalog')}
            className={`transition-all duration-300 cursor-pointer flex items-center gap-1 ${
              (activeSection === 'catalog' || currentPage === 'products')
                ? 'text-emerald-600 font-bold border-b-2 border-emerald-600 pb-1'
                : 'hover:text-emerald-600 text-slate-700'
            }`}
          >
            <Package className="w-4 h-4 text-emerald-600" />
            <span>Products</span>
          </button>
          <button
            onClick={() => handleNavClick('store', 'pricing')}
            className={`transition-all duration-300 cursor-pointer ${
              activeSection === 'pricing' && currentPage === 'store'
                ? 'text-emerald-600 font-bold border-b-2 border-emerald-600 pb-1'
                : 'hover:text-emerald-600 text-slate-700'
            }`}
          >
            Subscriptions
          </button>
          <button
            onClick={() => handleNavClick('store', 'reviews')}
            className={`transition-all duration-300 cursor-pointer ${
              activeSection === 'reviews' && currentPage === 'store'
                ? 'text-emerald-600 font-bold border-b-2 border-emerald-600 pb-1'
                : 'hover:text-emerald-600 text-slate-700'
            }`}
          >
            Reviews
          </button>
          <button
            onClick={onOpenAdmin}
            className={`transition-all duration-300 cursor-pointer flex items-center gap-1 ${
              currentPage === 'admin'
                ? 'text-emerald-600 font-bold border-b-2 border-emerald-600 pb-1'
                : 'hover:text-emerald-600 text-slate-700'
            }`}
          >
            <Shield className="w-4 h-4 text-emerald-600" />
            <span>Admin Portal</span>
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Desktop Navbar Quick Search Bar */}
          <div ref={searchContainerRef} className="relative hidden lg:block w-52 xl:w-64">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                onFocus={() => setIsSearchOpen(true)}
                placeholder="Search juices, shakes..."
                className="w-full bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-xs font-semibold text-slate-900 pl-9 pr-8 py-2 rounded-full border border-slate-200/80 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 p-0.5 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Live Search Suggestions Dropdown */}
            {isSearchOpen && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.12)] border border-slate-100 overflow-hidden z-50 p-2 space-y-1 animate-fade-in">
                <div className="px-3 py-1 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                  Products ({searchResults.length})
                </div>
                {searchResults.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelectSearchResult(item)}
                    className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors text-left group cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-8 h-8 rounded-lg object-cover border border-slate-100"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-600 truncate">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-slate-500 capitalize">
                        {item.category} • ₹{item.price.toFixed(2)}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Search Button */}
          <button
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            className="lg:hidden p-2.5 rounded-full bg-slate-50 hover:bg-slate-100 text-[#051A24] transition-colors cursor-pointer"
            aria-label="Toggle search"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            aria-label="Open cart"
            className="relative p-3 rounded-full bg-slate-50 hover:bg-slate-100 text-[#051A24] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 ring-2 ring-white"></span>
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
                className="text-xs text-slate-500 hover:text-slate-900 underline cursor-pointer"
              >
                Log out
              </button>
            </div>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={onOpenLogin}
              className="hidden sm:inline-flex"
            >
              Sign In
            </Button>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-full bg-slate-50 text-[#051A24]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Search Overlay Bar */}
      {mobileSearchOpen && (
        <div className="lg:hidden bg-slate-50 border-b border-slate-200 px-4 py-3 animate-fade-in">
          <div className="relative flex items-center max-w-md mx-auto">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search juices, shakes, cleanses..."
              className="w-full bg-white text-xs font-semibold text-slate-900 pl-9 pr-8 py-2.5 rounded-full border border-slate-200 focus:border-emerald-500 outline-none shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Mobile Search Suggestions */}
          {searchResults.length > 0 && (
            <div className="mt-2 max-w-md mx-auto bg-white rounded-2xl p-2 border border-slate-200 shadow-lg space-y-1">
              {searchResults.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelectSearchResult(item)}
                  className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 text-left cursor-pointer"
                >
                  <img src={item.image} alt={item.name} className="w-8 h-8 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-slate-900 truncate">{item.name}</div>
                    <div className="text-[11px] text-slate-500 capitalize">{item.category} • ₹{item.price.toFixed(2)}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-6 py-4 space-y-3 animate-fade-in text-sm font-semibold text-[#051A24]">
          <button
            onClick={() => handleNavClick('store')}
            className={`block w-full text-left py-2 ${
              activeSection === 'home' ? 'text-emerald-600 font-bold' : 'hover:text-emerald-600'
            }`}
          >
            Home Page
          </button>
          <button
            onClick={() => handleNavClick('store', 'catalog')}
            className={`block w-full text-left py-2 flex items-center gap-2 ${
              activeSection === 'catalog' ? 'text-emerald-600 font-bold' : 'hover:text-emerald-600'
            }`}
          >
            <Package className="w-4 h-4 text-emerald-600" />
            <span>Product Catalog Section</span>
          </button>
          <button
            onClick={() => handleNavClick('store', 'pricing')}
            className={`block w-full text-left py-2 ${
              activeSection === 'pricing' ? 'text-emerald-600 font-bold' : 'hover:text-emerald-600'
            }`}
          >
            Subscriptions
          </button>
          <button
            onClick={() => handleNavClick('store', 'reviews')}
            className={`block w-full text-left py-2 ${
              activeSection === 'reviews' ? 'text-emerald-600 font-bold' : 'hover:text-emerald-600'
            }`}
          >
            Customer Reviews
          </button>
          <button
            onClick={onOpenAdmin}
            className="block w-full text-left py-2 text-slate-900 font-bold hover:text-emerald-600 flex items-center gap-2"
          >
            <Shield className="w-4 h-4 text-emerald-600" />
            <span>Admin Portal</span>
          </button>
        </div>
      )}
    </header>
  );
};

export const Navbar = NavbarComponent;
export default Navbar;
