import { getSupabaseClient, getSupabaseConfig } from './supabase';
import {
  Product,
  Order,
  QRTable,
  Coupon,
  CustomerReview,
  Customer,
  HomepageConfig,
  MediaAsset,
  AuditLog,
  StaffMember,
} from '../types';
import { PRODUCTS_DATA } from '../data/products';
import {
  INITIAL_ORDERS,
  INITIAL_QR_TABLES,
  INITIAL_COUPONS,
  INITIAL_REVIEWS,
  INITIAL_CUSTOMERS,
  INITIAL_HOMEPAGE_CONFIG,
  INITIAL_MEDIA_ASSETS,
  INITIAL_AUDIT_LOGS,
  INITIAL_STAFF_MEMBERS,
} from '../data/adminMockData';

export interface DataFetchResult<T> {
  data: T;
  isSupabase: boolean;
  message: string;
}

/**
 * Utility to safely parse JSON strings or objects
 */
function parseJsonIfNeeded<T>(val: any, fallback: T): T {
  if (!val) return fallback;
  if (typeof val === 'object') return val as T;
  try {
    return JSON.parse(val) as T;
  } catch (e) {
    return fallback;
  }
}

// ----------------------------------------------------
// 1. PRODUCTS
// ----------------------------------------------------

export async function fetchProductsFromSupabase(): Promise<DataFetchResult<Product[]>> {
  const client = getSupabaseClient();
  const config = getSupabaseConfig();

  if (!client || !config.isConfigured) {
    return {
      data: PRODUCTS_DATA,
      isSupabase: false,
      message: 'Supabase credentials not configured. Using local catalog data.',
    };
  }

  try {
    const { data, error } = await client
      .from('products')
      .select('*')
      .order('created_at', { ascending: true });

    if (error || !data || data.length === 0) {
      console.warn('Supabase products table query returned empty/error:', error?.message);
      return {
        data: PRODUCTS_DATA,
        isSupabase: false,
        message: error ? `Supabase table error: ${error.message}. Showing local catalog.` : 'No products in database yet.',
      };
    }

    const mappedProducts: Product[] = data.map((row: any) => ({
      id: row.id,
      name: row.name,
      subtext: row.subtext || '',
      category: row.category,
      price: Number(row.price),
      rating: Number(row.rating || 5.0),
      reviewsCount: Number(row.reviews_count || row.reviewsCount || 0),
      badge: row.badge,
      specs: parseJsonIfNeeded(row.specs, {
        protein: '0g',
        caffeine: '0mg',
        calories: 100,
        sugar: '0g',
        volume: '350ml',
      }),
      ingredients: parseJsonIfNeeded(row.ingredients, []),
      nutrition: parseJsonIfNeeded(row.nutrition, {
        potassium: '0mg',
        calcium: '0mg',
        vitaminA: '0%',
        vitaminD: '0%',
        iron: '0%',
      }),
      pairing: row.pairing || '',
      image: row.image,
      imageUrl: row.image,
      inStock: row.in_stock ?? row.inStock ?? true,
      featured: row.featured ?? false,
      seoTitle: row.seo_title || row.seoTitle,
      seoDescription: row.seo_description || row.seoDescription,
    }));

    return {
      data: mappedProducts,
      isSupabase: true,
      message: `Successfully loaded ${mappedProducts.length} real products from Supabase!`,
    };
  } catch (err: any) {
    console.error('Error fetching products from Supabase:', err);
    return {
      data: PRODUCTS_DATA,
      isSupabase: false,
      message: `Database query exception: ${err.message || 'Connection failed'}. Using local catalog.`,
    };
  }
}

export async function updateProductPriceInSupabase(productId: string, newPrice: number): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client) return false;

  try {
    const { error } = await client
      .from('products')
      .update({ price: newPrice })
      .eq('id', productId);

    if (error) {
      console.warn('Failed to update product price in Supabase:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Exception updating product price:', err);
    return false;
  }
}

export async function toggleProductStockInSupabase(productId: string, currentInStock: boolean): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client) return false;

  try {
    const { error } = await client
      .from('products')
      .update({ in_stock: !currentInStock })
      .eq('id', productId);

    if (error) {
      console.warn('Failed to update product stock in Supabase:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Exception updating product stock:', err);
    return false;
  }
}

export async function addProductToSupabase(product: Product): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client) return false;

  try {
    const row = {
      id: product.id,
      name: product.name,
      subtext: product.subtext,
      category: product.category,
      price: product.price,
      rating: product.rating,
      reviews_count: product.reviewsCount,
      badge: product.badge,
      specs: product.specs,
      ingredients: product.ingredients,
      nutrition: product.nutrition,
      pairing: product.pairing,
      image: product.image,
      in_stock: product.inStock ?? true,
      featured: product.featured ?? false,
      seo_title: product.seoTitle,
      seo_description: product.seoDescription,
    };

    const { error } = await client.from('products').upsert(row);
    if (error) {
      console.warn('Failed to insert product into Supabase:', error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Exception inserting product into Supabase:', err);
    return false;
  }
}

// ----------------------------------------------------
// 2. ORDERS
// ----------------------------------------------------

export async function fetchOrdersFromSupabase(): Promise<DataFetchResult<Order[]>> {
  const client = getSupabaseClient();
  const config = getSupabaseConfig();

  if (!client || !config.isConfigured) {
    return {
      data: INITIAL_ORDERS,
      isSupabase: false,
      message: 'Supabase credentials not configured. Using local order state.',
    };
  }

  try {
    const { data, error } = await client
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return {
        data: INITIAL_ORDERS,
        isSupabase: false,
        message: error ? `Supabase error: ${error.message}` : 'No orders in DB. Fallback to mock.',
      };
    }

    const mappedOrders: Order[] = data.map((row: any) => ({
      id: row.id,
      tableNumber: row.table_number || row.tableNumber || 'Table #01',
      customerName: row.customer_name || row.customerName || 'Walk-in Guest',
      customerEmail: row.customer_email || row.customerEmail || '',
      items: parseJsonIfNeeded(row.items, []),
      totalAmount: Number(row.total_amount || row.totalAmount || 0),
      status: row.status || 'Received',
      priority: row.priority || 'Standard',
      elapsedMinutes: Number(row.elapsed_minutes || row.elapsedMinutes || 0),
      date: row.date || new Date().toISOString().split('T')[0],
      time: row.time || '',
      paymentMethod: row.payment_method || row.paymentMethod,
      shippingAddress: row.shipping_address || row.shippingAddress,
    }));

    return {
      data: mappedOrders,
      isSupabase: true,
      message: `Fetched ${mappedOrders.length} live orders from Supabase.`,
    };
  } catch (err: any) {
    return {
      data: INITIAL_ORDERS,
      isSupabase: false,
      message: err.message || 'Error querying orders',
    };
  }
}

export async function updateOrderStatusInSupabase(orderId: string, status: Order['status']): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client) return false;

  try {
    const { error } = await client.from('orders').update({ status }).eq('id', orderId);
    return !error;
  } catch {
    return false;
  }
}

export async function saveOrderToSupabase(order: Order): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client) return false;

  try {
    const row = {
      id: order.id,
      table_number: order.tableNumber,
      customer_name: order.customerName,
      customer_email: order.customerEmail,
      items: order.items,
      total_amount: order.totalAmount,
      status: order.status,
      priority: order.priority,
      elapsed_minutes: order.elapsedMinutes,
      date: order.date,
      time: order.time,
      payment_method: order.paymentMethod,
      shipping_address: order.shippingAddress,
    };
    const { error } = await client.from('orders').upsert(row);
    return !error;
  } catch {
    return false;
  }
}

// ----------------------------------------------------
// 3. QR TABLES
// ----------------------------------------------------

export async function fetchQRTablesFromSupabase(): Promise<DataFetchResult<QRTable[]>> {
  const client = getSupabaseClient();
  if (!client || !getSupabaseConfig().isConfigured) {
    return { data: INITIAL_QR_TABLES, isSupabase: false, message: 'Using initial tables' };
  }
  try {
    const { data, error } = await client.from('qr_tables').select('*').order('table_number');
    if (error || !data || data.length === 0) {
      return { data: INITIAL_QR_TABLES, isSupabase: false, message: error?.message || 'No tables' };
    }
    const mapped: QRTable[] = data.map((row: any) => ({
      id: row.id,
      tableNumber: row.table_number || row.tableNumber,
      slug: row.slug,
      qrUrl: row.qr_url || row.qrUrl,
      qrToken: row.qr_token || row.qrToken,
      location: row.location || 'Indoor Main Dining',
      status: row.status || 'Active',
      activeOrderId: row.active_order_id || row.activeOrderId,
      scansToday: Number(row.scans_today || row.scansToday || 0),
    }));
    return { data: mapped, isSupabase: true, message: `Loaded ${mapped.length} QR tables.` };
  } catch (err: any) {
    return { data: INITIAL_QR_TABLES, isSupabase: false, message: err.message };
  }
}

// ----------------------------------------------------
// 4. COUPONS
// ----------------------------------------------------

export async function fetchCouponsFromSupabase(): Promise<DataFetchResult<Coupon[]>> {
  const client = getSupabaseClient();
  if (!client || !getSupabaseConfig().isConfigured) {
    return { data: INITIAL_COUPONS, isSupabase: false, message: 'Using initial coupons' };
  }
  try {
    const { data, error } = await client.from('coupons').select('*');
    if (error || !data || data.length === 0) {
      return { data: INITIAL_COUPONS, isSupabase: false, message: error?.message || 'No coupons' };
    }
    const mapped: Coupon[] = data.map((row: any) => ({
      id: row.id,
      code: row.code,
      discountType: row.discount_type || row.discountType,
      discountValue: Number(row.discount_value || row.discountValue),
      usageCount: Number(row.usage_count || row.usageCount || 0),
      maxUses: Number(row.max_uses || row.maxUses || 100),
      expiryDate: row.expiry_date || row.expiryDate,
      isActive: row.is_active ?? row.isActive ?? true,
    }));
    return { data: mapped, isSupabase: true, message: `Loaded ${mapped.length} coupons.` };
  } catch (err: any) {
    return { data: INITIAL_COUPONS, isSupabase: false, message: err.message };
  }
}

// ----------------------------------------------------
// 5. CUSTOMER REVIEWS
// ----------------------------------------------------

export async function fetchReviewsFromSupabase(): Promise<DataFetchResult<CustomerReview[]>> {
  const client = getSupabaseClient();
  if (!client || !getSupabaseConfig().isConfigured) {
    return { data: INITIAL_REVIEWS, isSupabase: false, message: 'Using initial reviews' };
  }
  try {
    const { data, error } = await client.from('customer_reviews').select('*');
    if (error || !data || data.length === 0) {
      return { data: INITIAL_REVIEWS, isSupabase: false, message: error?.message || 'No reviews' };
    }
    const mapped: CustomerReview[] = data.map((row: any) => ({
      id: row.id,
      author: row.author,
      avatar: row.avatar || '',
      rating: Number(row.rating || 5),
      comment: row.comment,
      date: row.date,
      tableNumber: row.table_number || row.tableNumber,
      isFeatured: row.is_featured ?? row.isFeatured ?? false,
      status: row.status || 'Approved',
    }));
    return { data: mapped, isSupabase: true, message: `Loaded ${mapped.length} customer reviews.` };
  } catch (err: any) {
    return { data: INITIAL_REVIEWS, isSupabase: false, message: err.message };
  }
}

// ----------------------------------------------------
// 6. CUSTOMERS
// ----------------------------------------------------

export async function fetchCustomersFromSupabase(): Promise<DataFetchResult<Customer[]>> {
  const client = getSupabaseClient();
  if (!client || !getSupabaseConfig().isConfigured) {
    return { data: INITIAL_CUSTOMERS, isSupabase: false, message: 'Using initial customers' };
  }
  try {
    const { data, error } = await client.from('customers').select('*');
    if (error || !data || data.length === 0) {
      return { data: INITIAL_CUSTOMERS, isSupabase: false, message: error?.message || 'No customers' };
    }
    const mapped: Customer[] = data.map((row: any) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      avatar: row.avatar || '',
      tier: row.tier || 'Standard',
      totalSpent: Number(row.total_spent || row.totalSpent || 0),
      totalOrders: Number(row.total_orders || row.totalOrders || 0),
      joinDate: row.join_date || row.joinDate,
      subscriptionStatus: row.subscription_status || row.subscriptionStatus || 'None',
      subscriptionPlan: row.subscription_plan || row.subscriptionPlan,
      phone: row.phone,
    }));
    return { data: mapped, isSupabase: true, message: `Loaded ${mapped.length} customers.` };
  } catch (err: any) {
    return { data: INITIAL_CUSTOMERS, isSupabase: false, message: err.message };
  }
}

// ----------------------------------------------------
// 7. STAFF MEMBERS
// ----------------------------------------------------

export async function fetchStaffMembersFromSupabase(): Promise<DataFetchResult<StaffMember[]>> {
  const client = getSupabaseClient();
  if (!client || !getSupabaseConfig().isConfigured) {
    return { data: INITIAL_STAFF_MEMBERS, isSupabase: false, message: 'Using initial staff members' };
  }
  try {
    const { data, error } = await client.from('staff_members').select('*');
    if (error || !data || data.length === 0) {
      return { data: INITIAL_STAFF_MEMBERS, isSupabase: false, message: error?.message || 'No staff members' };
    }
    const mapped: StaffMember[] = data.map((row: any) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      role: row.role || 'Staff',
      status: row.status || 'Active',
      avatar: row.avatar || '',
      lastActive: row.last_active || row.lastActive || 'Recently',
    }));
    return { data: mapped, isSupabase: true, message: `Loaded ${mapped.length} staff members.` };
  } catch (err: any) {
    return { data: INITIAL_STAFF_MEMBERS, isSupabase: false, message: err.message };
  }
}

export async function addStaffMemberToSupabase(staff: StaffMember): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client) return false;
  try {
    const row = {
      id: staff.id,
      name: staff.name,
      email: staff.email,
      role: staff.role,
      status: staff.status,
      avatar: staff.avatar,
      last_active: staff.lastActive,
    };
    const { error } = await client.from('staff_members').upsert(row);
    return !error;
  } catch {
    return false;
  }
}
