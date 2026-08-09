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
import { AnimatedPaperMenu } from './components/AnimatedPaperMenu';

// QR Digital Ordering Components & Store
import { useTableSessionStore } from './store/tableSessionStore';
import { TableLandingView } from './components/qr/TableLandingView';
import { QRMenuCatalog } from './components/qr/QRMenuCatalog';
import { QRCartDrawer } from './components/qr/QRCartDrawer';
import { OrderStatusView } from './components/qr/OrderStatusView';
import { KitchenAdminPanel } from './components/qr/KitchenAdminPanel';

import { PRODUCTS_DATA } from './data/products';
import { Product, CartItem, User } from './types';
import { QrCode, ChefHat, Store, Sparkles, CheckCircle2 } from 'lucide-react';
import {
  fetchProductsFromSupabase,
  updateProductPriceInSupabase,
  toggleProductStockInSupabase,
  addProductToSupabase,
} from './lib/supabaseDataService';

// Lazy loading heavy admin pages
const LoginModal = lazy(() => import('./components/LoginModal'));
const AdminDashboard = lazy(() => import('./components/AdminDashboard'));
const AdminPage = lazy(() => import('./components/AdminPage'));
const CartDrawer = lazy(() => import('./components/CartDrawer'));
const BookingModal = lazy(() => import('./components/BookingModal'));
const ProductsPage = lazy(() => import('./components/ProductsPage'));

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
  // Navigation / Mode State: 'store' by default (Main Website Window)
  const [appMode, setAppMode] = useState<'store' | 'products' | 'qr_catalog' | 'kitchen' | 'admin'>('store');

  // QR Session Store
  const {
    activeView,
    setActiveView,
    initTableSession,
    tableId,
    sessionToken,
    activeOrder,
    showReadyNotification,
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
        setAppMode('store'); // Set Main Website as default window after QR scan!
      } else if (hash === '#admin' || path === '/admin') {
        setAppMode('admin');
      } else if (hash === '#products' || path === '/products') {
        setAppMode('products');
      } else if (hash === '#kitchen' || path === '/kitchen') {
        setAppMode('kitchen');
      }
    };

    handleLocationCheck();
    window.addEventListener('hashchange', handleLocationCheck);
    window.addEventListener('popstate', handleLocationCheck);
    return () => {
      window.removeEventListener('hashchange', handleLocationCheck);
      window.removeEventListener('popstate', handleLocationCheck);
    };
  }, [initTableSession]);

  // Main website store state
  const [products, setProducts] = useState<Product[]>(PRODUCTS_DATA);
  const [isSupabaseConnected, setIsSupabaseConnected] = useState<boolean>(false);

  // Fetch real data from Supabase on mount
  useEffect(() => {
    let isMounted = true;
    async function loadRealData() {
      const res = await fetchProductsFromSupabase();
      if (isMounted) {
        setProducts(res.data);
        setIsSupabaseConnected(res.isSupabase);
      }
    }
    loadRealData();
    return () => {
      isMounted = false;
    };
  }, []);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Store Open / Closed Status
  const [isStoreOpen, setIsStoreOpen] = useState<boolean>(() => {
    return localStorage.getItem('fjb_is_store_open') !== 'false';
  });

  const handleToggleStoreStatus = useCallback(() => {
    setIsStoreOpen((prev) => {
      const next = !prev;
      localStorage.setItem('fjb_is_store_open', String(next));
      return next;
    });
  }, []);

  // Modals State
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isPaperMenuOpen, setIsPaperMenuOpen] = useState(false);

  const handleOpenCart = useCallback(() => setIsCartOpen(true), []);
  const handleCloseCart = useCallback(() => setIsCartOpen(false), []);
  const handleOpenLogin = useCallback(() => setIsLoginOpen(true), []);
  const handleCloseLogin = useCallback(() => setIsLoginOpen(false), []);
  const handleOpenBooking = useCallback(() => setIsBookingOpen(true), []);
  const handleCloseBooking = useCallback(() => setIsBookingOpen(false), []);
  const handleOpenPaperMenu = useCallback(() => setIsPaperMenuOpen(true), []);
  const handleClosePaperMenu = useCallback(() => setIsPaperMenuOpen(false), []);
  const handleCloseAdmin = useCallback(() => setIsAdminOpen(false), []);
  const handleLogout = useCallback(() => setCurrentUser(null), []);

  const handleAddToCart = useCallback((product: Product) => {
    if (!isStoreOpen) {
      alert('⚠️ The store is currently closed for live orders. Re-opens daily at 7:00 AM.');
      return;
    }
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
  }, [isStoreOpen]);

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
    updateProductPriceInSupabase(productId, newPrice);
  }, []);

  const handleToggleStock = useCallback((productId: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const newInStock = p.inStock === false;
          toggleProductStockInSupabase(productId, p.inStock ?? true);
          return { ...p, inStock: newInStock };
        }
        return p;
      })
    );
  }, []);

  const handleAddProduct = useCallback((newProd: Product) => {
    setProducts((prev) => [newProd, ...prev]);
    addProductToSupabase(newProd);
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  // 1. RENDER FULL-PAGE ADMIN MANAGEMENT IF ROUTE IS #admin
  if (appMode === 'admin') {
    return (
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#051A24] text-[#051A24]">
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
          isStoreOpen={isStoreOpen}
          onToggleStoreStatus={handleToggleStoreStatus}
        />
      </Suspense>
    );
  }

  // 2. RENDER DEDICATED PRODUCTS PAGE IF ROUTE IS #products
  if (appMode === 'products') {
    return (
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="w-8 h-8 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }>
        <ProductsPage
          products={products}
          onAddToCart={handleAddToCart}
          cartCount={cartCount}
          onOpenCart={handleOpenCart}
          onOpenLogin={handleOpenLogin}
          onOpenAdmin={() => setAppMode('admin')}
          onNavigatePage={(page) => setAppMode(page)}
          currentUser={currentUser}
          onLogout={handleLogout}
          onOpenBooking={handleOpenBooking}
        />

        <BottomNav onOpenBooking={handleOpenPaperMenu} />

        <AnimatedPaperMenu
          isOpen={isPaperMenuOpen}
          onClose={handleClosePaperMenu}
          products={products}
          onAddToCart={handleAddToCart}
          onOpenCart={handleOpenCart}
          cartCount={cartCount}
        />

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
      </Suspense>
    );
  }

  // 2. RENDER KITCHEN ADMIN DISPLAY IF MODE IS KITCHEN
  if (appMode === 'kitchen') {
    return <KitchenAdminPanel />;
  }

  // 3. RENDER QR APPS (Catalog / Tracker) IF USER SWITCHES VIEW
  if (appMode === 'qr_catalog') {
    return (
      <div className="min-h-screen bg-slate-50 relative font-sans">
        {activeView === 'landing' && <TableLandingView />}
        {activeView === 'menu' && (
          <>
            <QRMenuCatalog />
            <QRCartDrawer />
          </>
        )}
        {activeView === 'status' && <OrderStatusView />}
      </div>
    );
  }

  // 4. RENDER DEFAULT MAIN BRAND WEBSITE (HERO + 3D CAN + PRODUCTS + FOOTER)
  return (
    <div className="min-h-screen bg-white text-[#051A24] font-sans selection:bg-[#051A24] selection:text-white relative">
      {/* Store Closed Banner */}
      {!isStoreOpen && (
        <div className="bg-rose-950 text-rose-100 text-xs font-bold py-2.5 px-4 text-center flex items-center justify-center gap-2 border-b border-rose-800 shadow-md">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
          <span>STORE CLOSED: Kitchen is currently offline for live ordering • Pre-orders available for 7:00 AM</span>
        </div>
      )}



      {/* Navigation Header with Table Badge */}
      <Navbar
        cartCount={cartCount}
        onOpenCart={handleOpenCart}
        onOpenLogin={handleOpenLogin}
        onOpenAdmin={() => setAppMode('admin')}
        onNavigatePage={(page) => setAppMode(page)}
        currentPage={appMode}
        currentUser={currentUser}
        onLogout={handleLogout}
        tableId={tableId}
        onOpenMagazine={handleOpenPaperMenu}
      />

      {/* Hero Section */}
      <HeroSection
        onOpenCart={handleOpenCart}
        onOpenLogin={handleOpenLogin}
        isStoreOpen={isStoreOpen}
        onOpenMagazine={handleOpenPaperMenu}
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
      <BottomNav onOpenBooking={handleOpenPaperMenu} />

      {/* Animated 3D Magazine Menu */}
      <AnimatedPaperMenu
        isOpen={isPaperMenuOpen}
        onClose={handleClosePaperMenu}
        products={products}
        onAddToCart={handleAddToCart}
        onOpenCart={handleOpenCart}
        cartCount={cartCount}
      />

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
