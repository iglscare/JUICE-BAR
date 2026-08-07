import React, { useState } from 'react';
import { AdminSidebar } from './admin/AdminSidebar';
import { AdminHeader } from './admin/AdminHeader';
import { AdminDashboardView } from './admin/AdminDashboardView';
import { AdminProductsView } from './admin/AdminProductsView';
import { AdminOrdersView } from './admin/AdminOrdersView';
import { AdminQRTablesView } from './admin/AdminQRTablesView';
import { AdminCouponsView } from './admin/AdminCouponsView';
import { AdminReviewsView } from './admin/AdminReviewsView';
import { AdminHomepageBuilderView } from './admin/AdminHomepageBuilderView';
import { AdminCustomersView } from './admin/AdminCustomersView';
import { AdminMediaLibraryView } from './admin/AdminMediaLibraryView';
import { AdminAnalyticsView } from './admin/AdminAnalyticsView';
import { AdminStaffSecurityView } from './admin/AdminStaffSecurityView';
import { AdminSettingsView } from './admin/AdminSettingsView';
import { AdminQuickSearchModal } from './admin/AdminQuickSearchModal';
import { AdminNotificationsDrawer } from './admin/AdminNotificationsDrawer';
import {
  Product,
  User,
  Order,
  OrderStatus,
  Customer,
  HomepageConfig,
  MediaAsset,
  AuditLog,
  StaffMember,
  QRTable,
  Coupon,
  CustomerReview,
} from '../types';
import {
  INITIAL_ORDERS,
  INITIAL_CUSTOMERS,
  INITIAL_HOMEPAGE_CONFIG,
  INITIAL_MEDIA_ASSETS,
  INITIAL_AUDIT_LOGS,
  INITIAL_STAFF_MEMBERS,
  INITIAL_QR_TABLES,
  INITIAL_COUPONS,
  INITIAL_REVIEWS,
} from '../data/adminMockData';
import { AnimatePresence, motion } from 'framer-motion';
import {
  fetchOrdersFromSupabase,
  updateOrderStatusInSupabase,
  fetchQRTablesFromSupabase,
  fetchCouponsFromSupabase,
  fetchReviewsFromSupabase,
  fetchCustomersFromSupabase,
  fetchStaffMembersFromSupabase,
  addStaffMemberToSupabase,
} from '../lib/supabaseDataService';

interface AdminPageProps {
  products: Product[];
  onUpdateProductPrice: (productId: string, newPrice: number) => void;
  onToggleStock: (productId: string) => void;
  onAddProduct?: (newProduct: Product) => void;
  onReturnToStore: () => void;
  currentUser: User | null;
  onLogout: () => void;
  isStoreOpen?: boolean;
  onToggleStoreStatus?: () => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({
  products: initialProducts,
  onUpdateProductPrice,
  onToggleStock,
  onAddProduct: externalAddProduct,
  onReturnToStore,
  currentUser,
  onLogout,
  isStoreOpen = true,
  onToggleStoreStatus,
}) => {
  // Navigation
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Search & Notifications Drawers
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);

  // State Management
  const [localProducts, setLocalProducts] = useState<Product[]>(initialProducts);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [qrTables, setQrTables] = useState<QRTable[]>(INITIAL_QR_TABLES);
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [reviews, setReviews] = useState<CustomerReview[]>(INITIAL_REVIEWS);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [homepageConfig, setHomepageConfig] = useState<HomepageConfig>(INITIAL_HOMEPAGE_CONFIG);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>(INITIAL_MEDIA_ASSETS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [staffMembers, setStaffMembers] = useState<StaffMember[]>(INITIAL_STAFF_MEMBERS);

  // Notifications State
  const [notifications, setNotifications] = useState([
    {
      id: 'n-1',
      title: 'New Table QR Order Received!',
      desc: 'Table #04 placed an order for 2x Pineapple Sriracha Elixir',
      time: '3 mins ago',
      unread: true,
      type: 'order' as const,
    },
    {
      id: 'n-2',
      title: 'Low Stock Restock Warning',
      desc: 'Green Detox Smoothie inventory at 4 bottles',
      time: '18 mins ago',
      unread: true,
      type: 'stock' as const,
    },
    {
      id: 'n-3',
      title: 'Live Homepage Updated',
      desc: 'Hero banner video updated by Viktor Oddy',
      time: '1 hour ago',
      unread: false,
      type: 'system' as const,
    },
  ]);

  // Sync external products with local state
  React.useEffect(() => {
    setLocalProducts(initialProducts);
  }, [initialProducts]);

  // Load live Supabase data for all Admin entities
  React.useEffect(() => {
    let isMounted = true;
    async function loadAdminData() {
      const [ordRes, tblRes, cpnRes, revRes, custRes, stfRes] = await Promise.all([
        fetchOrdersFromSupabase(),
        fetchQRTablesFromSupabase(),
        fetchCouponsFromSupabase(),
        fetchReviewsFromSupabase(),
        fetchCustomersFromSupabase(),
        fetchStaffMembersFromSupabase(),
      ]);

      if (isMounted) {
        setOrders(ordRes.data);
        setQrTables(tblRes.data);
        setCoupons(cpnRes.data);
        setReviews(revRes.data);
        setCustomers(custRes.data);
        setStaffMembers(stfRes.data);
      }
    }
    loadAdminData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Product Operations
  const handleAddProduct = (newProduct: Product) => {
    setLocalProducts((prev) => [newProduct, ...prev]);
    if (externalAddProduct) {
      externalAddProduct(newProduct);
    }
  };

  const handleUpdateProduct = (updated: Product) => {
    setLocalProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    onUpdateProductPrice(updated.id, updated.price);
  };

  const handleDeleteProduct = (productId: string) => {
    setLocalProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  // Order Operations
  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    );
    updateOrderStatusInSupabase(orderId, newStatus);
  };

  // QR Table Operations
  const handleAddQRTable = (newTable: QRTable) => {
    setQrTables((prev) => [...prev, newTable]);
  };

  const handleUpdateTableStatus = (tableId: string, status: 'Occupied' | 'Available' | 'Reserved') => {
    setQrTables((prev) =>
      prev.map((t) => (t.id === tableId ? { ...t, status } : t))
    );
  };

  // Coupon Operations
  const handleAddCoupon = (coupon: Coupon) => {
    setCoupons((prev) => [coupon, ...prev]);
  };

  const handleToggleCoupon = (couponId: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === couponId ? { ...c, isActive: !c.isActive } : c))
    );
  };

  const handleDeleteCoupon = (couponId: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== couponId));
  };

  // Review Operations
  const handleToggleFeaturedReview = (reviewId: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, isFeatured: !r.isFeatured } : r))
    );
  };

  const handleUpdateReviewStatus = (
    reviewId: string,
    status: 'Approved' | 'Pending' | 'Flagged'
  ) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, status } : r))
    );
  };

  const handleDeleteReview = (reviewId: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
  };

  // Customer Subscription Operations
  const handleUpdateSubscriptionStatus = (
    customerId: string,
    status: 'Active' | 'Paused' | 'None'
  ) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === customerId ? { ...c, subscriptionStatus: status } : c))
    );
  };

  // Media Operations
  const handleUploadAsset = (asset: MediaAsset) => {
    setMediaAssets((prev) => [asset, ...prev]);
  };

  const handleDeleteAsset = (assetId: string) => {
    setMediaAssets((prev) => prev.filter((a) => a.id !== assetId));
  };

  // Staff Operations
  const handleAddStaffMember = (staff: StaffMember) => {
    setStaffMembers((prev) => [...prev, staff]);
    addStaffMemberToSupabase(staff);
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-emerald-400 selection:text-black flex flex-col relative">
      {/* ADMIN DASHBOARD WORKSPACE */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto p-4 sm:p-6 lg:p-8">
        {/* Sticky Glass Admin Header */}
        <AdminHeader
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
          onOpenQuickAction={() => setActiveTab('orders')}
          onReturnToStore={onReturnToStore}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen(true)}
          currentUser={currentUser}
          unreadCount={unreadCount}
          isStoreOpen={isStoreOpen}
          onToggleStoreStatus={onToggleStoreStatus}
          onLogout={onLogout}
        />

        {/* 2-Column Responsive Workspace Grid */}
        <div className="flex flex-col lg:flex-row items-start gap-8">
          {/* Left Desktop Sidebar Navigation */}
          <div className="hidden lg:block">
            <AdminSidebar
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onReturnToStore={onReturnToStore}
              onLogout={onLogout}
            />
          </div>

          {/* Mobile Sidebar Drawer Overlay */}
          <AnimatePresence>
            {isMobileSidebarOpen && (
              <div className="fixed inset-0 z-50 flex lg:hidden bg-black/60 backdrop-blur-sm">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  className="bg-white w-4/5 max-w-xs h-full p-4 overflow-y-auto shadow-2xl"
                >
                  <div className="flex justify-end mb-2">
                    <button
                      onClick={() => setIsMobileSidebarOpen(false)}
                      className="p-2 rounded-full bg-slate-100 text-slate-600 font-bold"
                    >
                      ✕
                    </button>
                  </div>
                  <AdminSidebar
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    onCloseMobile={() => setIsMobileSidebarOpen(false)}
                    onReturnToStore={onReturnToStore}
                    onLogout={onLogout}
                  />
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Right Main Content Canvas */}
          <main className="flex-1 w-full min-w-0">
            {activeTab === 'dashboard' && (
              <AdminDashboardView
                products={localProducts}
                onToggleStock={onToggleStock}
                onUpdateProductPrice={onUpdateProductPrice}
                onNavigateTab={(tab) => setActiveTab(tab)}
                onOpenAddProduct={() => setActiveTab('catalog')}
              />
            )}

            {activeTab === 'orders' && (
              <AdminOrdersView
                orders={orders}
                onUpdateOrderStatus={handleUpdateOrderStatus}
              />
            )}

            {activeTab === 'qr_tables' && (
              <AdminQRTablesView
                tables={qrTables}
                onAddTable={handleAddQRTable}
                onUpdateTableStatus={handleUpdateTableStatus}
              />
            )}

            {activeTab === 'catalog' && (
              <AdminProductsView
                products={localProducts}
                onAddProduct={handleAddProduct}
                onUpdateProduct={handleUpdateProduct}
                onDeleteProduct={handleDeleteProduct}
                onToggleStock={onToggleStock}
                onUpdateProductPrice={onUpdateProductPrice}
              />
            )}

            {activeTab === 'coupons' && (
              <AdminCouponsView
                coupons={coupons}
                onAddCoupon={handleAddCoupon}
                onToggleCoupon={handleToggleCoupon}
                onDeleteCoupon={handleDeleteCoupon}
              />
            )}

            {activeTab === 'reviews' && (
              <AdminReviewsView
                reviews={reviews}
                onToggleFeatured={handleToggleFeaturedReview}
                onUpdateStatus={handleUpdateReviewStatus}
                onDeleteReview={handleDeleteReview}
              />
            )}


            {activeTab === 'analytics' && <AdminAnalyticsView />}

            {activeTab === 'staff' && (
              <AdminStaffSecurityView
                staffMembers={staffMembers}
                auditLogs={auditLogs}
                onAddStaffMember={handleAddStaffMember}
              />
            )}

            {activeTab === 'settings' && <AdminSettingsView />}
          </main>
        </div>
      </div>

      {/* Cmd + K Global Quick Search Modal */}
      <AdminQuickSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={localProducts}
        orders={orders}
        customers={customers}
        onSelectTab={(tab) => setActiveTab(tab)}
      />

      {/* Slide-over Notifications Drawer */}
      <AdminNotificationsDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllRead={handleMarkAllNotificationsRead}
      />
    </div>
  );
};
export default AdminPage;
