import React, { useState, useEffect, useCallback, useMemo, lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductsCatalog } from './components/ProductsCatalog';
import { DesignStudioSection } from './components/DesignStudioSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialCarousel } from './components/TestimonialCarousel';
import { ProjectsSection } from './components/ProjectsSection';
import { PartnerSection } from './components/PartnerSection';
import { Footer } from './components/Footer';
import { CopyrightBar } from './components/CopyrightBar';
import { BottomNav } from './components/BottomNav';

// QR Digital Ordering Components & Store
import { useTableSessionStore } from './store/tableSessionStore';
import { TableLandingView } from './components/qr/TableLandingView';
import { QRMenuCatalog } from './components/qr/QRMenuCatalog';
import { QRCartDrawer } from './components/qr/QRCartDrawer';
import { OrderStatusView } from './components/qr/OrderStatusView';
import { KitchenAdminPanel } from './components/qr/KitchenAdminPanel';

import { PRODUCTS_DATA } from './data/products';
import { Product, CartItem, User } from './types';
import { QrCode, ChefHat, Store } from 'lucide-react';

// Lazy loading heavy admin pages
const LoginModal = lazy(() => import('./components/LoginModal'));
const AdminDashboard = lazy(() => import('./components/AdminDashboard'));
const AdminPage = lazy(() => import('./components/AdminPage'));
const CartDrawer = lazy(() => import('./components/CartDrawer'));
const BookingModal = lazy(() => import('./components/BookingModal'));

const marqueeJuiceImages = [
  'https://images.unsplash.com/photo-1622597467836-f3285f2131b7?auto=format&fit=crop&w=400&q=75',
  'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=400&q=75',
  'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=400&q=75',
  'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=75',
  'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=400&q=75',
  'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&w=400&q=75',
  'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=400&q=75',
  'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=75',
];

const duplicatedMarqueeImages = [...marqueeJuiceImages, ...marqueeJuiceImages];

export const App: React.FC = () => {
  // Navigation / Mode State: 'qr' for QR Digital Ordering, 'store' for main website, 'admin' for management
  const [appMode, setAppMode] = useState<'qr' | 'store' | 'admin'>('qr');

  // QR Session Store
  const {
    activeView,
    setActiveView,
    initTableSession,
    tableId,
  } = useTableSessionStore();

  // Automatic Table ID Extraction from URL or Hash e.g. /table/6 or #table/6
  useEffect(() => {
    const handleLocationCheck = () => {
      const hash = window.location.hash;
      const path = window.location.pathname;

      // Table extraction regex
      const tableMatch = hash.match(/#table\/(\d+)/) || path.match(/\/table\/(\d+)/);

      if (tableMatch && tableMatch[1]) {
        const parsedId = parseInt(tableMatch[1], 10);
        initTableSession(parsedId);
        setAppMode('qr');
      } else if (hash === '#admin' || path === '/admin') {
        setAppMode('admin');
      } else if (hash === '#kitchen') {
        setAppMode('qr');
        setActiveView('kitchen');
      }
    };

    handleLocationCheck();
    window.addEventListener('hashchange', handleLocationCheck);
    window.addEventListener('popstate', handleLocationCheck);
    return () => {
      window.removeEventListener('hashchange', handleLocationCheck);
      window.removeEventListener('popstate', handleLocationCheck);
    };
  }, [initTableSession, setActiveView]);

  // Main website store state
  const [products, setProducts] = useState<Product[]>(PRODUCTS_DATA);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Modals State
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleOpenCart = useCallback(() => setIsCartOpen(true), []);
  const handleCloseCart = useCallback(() => setIsCartOpen(false), []);
  const handleOpenLogin = useCallback(() => setIsLoginOpen(true), []);
  const handleCloseLogin = useCallback(() => setIsLoginOpen(false), []);
  const handleOpenBooking = useCallback(() => setIsBookingOpen(true), []);
  const handleCloseBooking = useCallback(() => setIsBookingOpen(false), []);
  const handleCloseAdmin = useCallback(() => setIsAdminOpen(false), []);
  const handleLogout = useCallback(() => setCurrentUser(null), []);

  const handleAddToCart = useCallback((product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const handleUpdateQuantity = useCallback((productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  }, []);

  const handleRemoveItem = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const handleClearCart = useCallback(() => setCart([]), []);

  const handleUpdateProductPrice = useCallback((productId: string, newPrice: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, price: newPrice } : p))
    );
  }, []);

  const handleToggleStock = useCallback((productId: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, inStock: p.inStock === false } : p
      )
    );
  }, []);

  const handleAddProduct = useCallback((newProd: Product) => {
    setProducts((prev) => [newProd, ...prev]);
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  // 1. RENDER FULL-PAGE ADMIN MANAGEMENT IF ROUTE IS #admin
  if (appMode === 'admin') {
    return (
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#051A24] text-white">
          <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }>
        <AdminPage
          products={products}
          onUpdateProductPrice={handleUpdateProductPrice}
          onToggleStock={handleToggleStock}
          onAddProduct={handleAddProduct}
          onReturnToStore={() => setAppMode('store')}
          currentUser={currentUser}
          onLogout={handleLogout}
        />
      </Suspense>
    );
  }

  // 2. RENDER QR DIGITAL ORDERING EXPERIENCE (Zero-Friction Table Ordering)
  if (appMode === 'qr') {
    return (
      <div className="min-h-screen bg-slate-50 relative font-sans">
        {/* Render View depending on activeView */}
        {activeView === 'landing' && <TableLandingView />}
        {activeView === 'menu' && (
          <>
            <QRMenuCatalog />
            <QRCartDrawer />
          </>
        )}
        {activeView === 'status' && <OrderStatusView />}
        {activeView === 'kitchen' && <KitchenAdminPanel />}

        {/* Quick Demo Switcher Dock at bottom left */}
        <div className="fixed bottom-3 left-3 z-50 flex items-center gap-2 bg-[#051A24]/90 backdrop-blur-md p-2 rounded-full border border-slate-700 shadow-2xl text-white text-xs font-mono">
          <button
            onClick={() => setActiveView('landing')}
            className={`px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
              activeView === 'landing' || activeView === 'menu' || activeView === 'status'
                ? 'bg-emerald-500 text-[#051A24] font-bold'
                : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Table #{tableId} QR</span>
          </button>

          <button
            onClick={() => setActiveView('kitchen')}
            className={`px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
              activeView === 'kitchen'
                ? 'bg-amber-400 text-[#051A24] font-bold'
                : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <ChefHat className="w-3.5 h-3.5" />
            <span>Kitchen KDS</span>
          </button>

          <button
            onClick={() => setAppMode('store')}
            className="px-3 py-1.5 rounded-full hover:bg-slate-800 text-slate-300 transition-all flex items-center gap-1.5 cursor-pointer border-l border-slate-700 ml-1"
          >
            <Store className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Website Home</span>
          </button>
        </div>
      </div>
    );
  }

  // 3. RENDER MAIN BRAND WEBSITE
  return (
    <div className="min-h-screen bg-white text-[#051A24] font-sans selection:bg-[#051A24] selection:text-white relative">
      {/* Navigation Header */}
      <Navbar
        cartCount={cartCount}
        onOpenCart={handleOpenCart}
        onOpenLogin={handleOpenLogin}
        onOpenAdmin={() => setAppMode('admin')}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Hero Section */}
      <HeroSection
        onOpenCart={handleOpenCart}
        onOpenLogin={handleOpenLogin}
      />

      {/* Infinite Marquee */}
      <section className="w-full mt-16 md:mt-20 mb-16 overflow-hidden">
        <div className="w-full animate-marquee-track">
          {duplicatedMarqueeImages.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Studio showcase ${index + 1}`}
              className="h-[280px] md:h-[500px] object-cover mx-3 rounded-2xl shadow-lg shrink-0 w-[240px] md:w-[420px]"
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </section>

      {/* Products Catalog */}
      <ProductsCatalog
        products={products}
        onAddToCart={handleAddToCart}
      />

      {/* Design Studio */}
      <DesignStudioSection onOpenBooking={handleOpenBooking} />

      {/* Pricing Section */}
      <PricingSection onOpenBooking={handleOpenBooking} />

      {/* Testimonial Carousel */}
      <TestimonialCarousel />

      {/* Projects Section */}
      <ProjectsSection />

      {/* Partner Section */}
      <PartnerSection onOpenBooking={handleOpenBooking} />

      {/* Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Copyright Bar */}
      <CopyrightBar />

      {/* Fixed Bottom Nav */}
      <BottomNav onOpenBooking={handleOpenCart} />

      {/* Floating Mode Dock for instant QR testing */}
      <div className="fixed bottom-3 left-3 z-50 flex items-center gap-2 bg-[#051A24]/90 backdrop-blur-md p-2 rounded-full border border-slate-700 shadow-2xl text-white text-xs font-mono">
        <button
          onClick={() => {
            setAppMode('qr');
            setActiveView('landing');
          }}
          className="px-3.5 py-1.5 bg-emerald-500 text-[#051A24] font-bold rounded-full transition-all flex items-center gap-1.5 cursor-pointer shadow-sm hover:bg-emerald-400"
        >
          <QrCode className="w-3.5 h-3.5" />
          <span>Launch QR Digital Ordering (Table #6)</span>
        </button>
      </div>

      {/* Modals & Drawers */}
      <Suspense fallback={null}>
        {isLoginOpen && (
          <LoginModal
            isOpen={isLoginOpen}
            onClose={handleCloseLogin}
            onLoginSuccess={(user) => {
              setCurrentUser(user);
              if (user.isAdmin) {
                setAppMode('admin');
              }
            }}
          />
        )}

        {isAdminOpen && (
          <AdminDashboard
            isOpen={isAdminOpen}
            onClose={handleCloseAdmin}
            products={products}
            onUpdateProductPrice={handleUpdateProductPrice}
            onToggleStock={handleToggleStock}
          />
        )}

        {isCartOpen && (
          <CartDrawer
            isOpen={isCartOpen}
            onClose={handleCloseCart}
            cartItems={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />
        )}

        {isBookingOpen && (
          <BookingModal
            isOpen={isBookingOpen}
            onClose={handleCloseBooking}
          />
        )}
      </Suspense>
    </div>
  );
};

export default App;
