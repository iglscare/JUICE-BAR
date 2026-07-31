import React, { useState, useEffect } from 'react';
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
import { LoginModal } from './components/LoginModal';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminPage } from './components/AdminPage';
import { CartDrawer } from './components/CartDrawer';
import { BookingModal } from './components/BookingModal';
import { PRODUCTS_DATA } from './data/products';
import { Product, CartItem, User } from './types';

const marqueeJuiceImages = [
  'https://images.unsplash.com/photo-1622597467836-f3285f2131b7?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
];

const duplicatedMarqueeImages = [...marqueeJuiceImages, ...marqueeJuiceImages];

export const App: React.FC = () => {
  // Navigation / View State
  const [currentView, setCurrentView] = useState<'store' | 'admin'>(() => {
    if (typeof window !== 'undefined') {
      return window.location.hash === '#admin' || window.location.pathname === '/admin' ? 'admin' : 'store';
    }
    return 'store';
  });

  useEffect(() => {
    const handleLocationCheck = () => {
      if (window.location.hash === '#admin' || window.location.pathname === '/admin') {
        setCurrentView('admin');
      } else {
        setCurrentView('store');
      }
    };

    window.addEventListener('hashchange', handleLocationCheck);
    window.addEventListener('popstate', handleLocationCheck);
    return () => {
      window.removeEventListener('hashchange', handleLocationCheck);
      window.removeEventListener('popstate', handleLocationCheck);
    };
  }, []);

  const navigateToAdmin = () => {
    window.location.hash = 'admin';
    setCurrentView('admin');
  };

  const navigateToStore = () => {
    window.location.hash = '';
    setCurrentView('store');
  };

  // Application State
  const [products, setProducts] = useState<Product[]>(PRODUCTS_DATA);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Modals & Drawers State
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Cart Operations
  const handleAddToCart = (product: Product) => {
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
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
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
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Product Admin Operations
  const handleUpdateProductPrice = (productId: string, newPrice: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, price: newPrice } : p))
    );
  };

  const handleToggleStock = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, inStock: p.inStock === false } : p
      )
    );
  };

  const handleAddProduct = (newProd: Product) => {
    setProducts((prev) => [newProd, ...prev]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Render Separate Full-Page Admin Dashboard if route is #admin or /admin
  if (currentView === 'admin') {
    return (
      <AdminPage
        products={products}
        onUpdateProductPrice={handleUpdateProductPrice}
        onToggleStock={handleToggleStock}
        onAddProduct={handleAddProduct}
        onReturnToStore={navigateToStore}
        currentUser={currentUser}
        onLogout={() => setCurrentUser(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#051A24] font-sans selection:bg-[#051A24] selection:text-white relative">
      {/* Navigation Header */}
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenAdmin={navigateToAdmin}
        currentUser={currentUser}
        onLogout={() => setCurrentUser(null)}
      />

      {/* 1. HERO SECTION */}
      <HeroSection
        onOpenCart={() => setIsCartOpen(true)}
        onOpenLogin={() => setIsLoginOpen(true)}
      />

      {/* 2. INFINITE MARQUEE */}
      <section className="w-full mt-16 md:mt-20 mb-16 overflow-hidden">
        <div className="w-full animate-marquee-track">
          {duplicatedMarqueeImages.map((src, index) => (
            <img
              key={index}
              src={src}
              alt={`Studio showcase ${index + 1}`}
              className="h-[280px] md:h-[500px] object-cover mx-3 rounded-2xl shadow-lg shrink-0 w-[240px] md:w-[420px]"
              loading="lazy"
            />
          ))}
        </div>
      </section>

      {/* PRODUCTS & JUICE CATALOG SECTION */}
      <ProductsCatalog
        products={products}
        onAddToCart={handleAddToCart}
      />

      {/* DESIGN & CRAFTSMANSHIP SHOWCASE SECTION */}
      <DesignStudioSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 4. PRICING SECTION */}
      <PricingSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 5. TESTIMONIAL CAROUSEL */}
      <TestimonialCarousel />

      {/* 6. PROJECTS SECTION */}
      <ProjectsSection />

      {/* 7. PARTNER SECTION */}
      <PartnerSection onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 8. FOOTER */}
      <Footer onOpenBooking={() => setIsBookingOpen(true)} />

      {/* 9. COPYRIGHT BAR */}
      <CopyrightBar />

      {/* 10. FIXED BOTTOM NAV */}
      <BottomNav onOpenBooking={() => setIsCartOpen(true)} />

      {/* MODALS & DRAWERS */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          if (user.isAdmin) {
            navigateToAdmin();
          }
        }}
      />

      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        onUpdateProductPrice={handleUpdateProductPrice}
        onToggleStock={handleToggleStock}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
};

export default App;
