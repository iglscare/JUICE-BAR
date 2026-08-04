import { create } from 'zustand';
import { QRProduct } from '../data/qrProductsData';

export type OrderStatus = 'Pending' | 'Preparing' | 'Ready' | 'Collected';

export interface CartItem {
  product: QRProduct;
  quantity: number;
}

export interface QROrder {
  id: string; // Order Token e.g. JB-241
  sessionToken: string; // FJB-73AFD92
  tableId: number;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  specialInstructions?: string;
  status: OrderStatus;
  createdAt: string; // ISO date or time string
  updatedAt: string;
}

interface TableSessionState {
  // Session & Table State
  tableId: number;
  sessionToken: string;
  isTableDetected: boolean;
  activeView: 'landing' | 'menu' | 'status' | 'kitchen';
  
  // Cart State
  cart: CartItem[];
  specialInstructions: string;
  isCartOpen: boolean;

  // Active Order & Order History
  activeOrder: QROrder | null;
  orders: QROrder[];
  showReadyNotification: boolean;
  readyNotificationOrder: QROrder | null;

  // Actions
  initTableSession: (tableId: number) => void;
  setTableId: (tableId: number) => void;
  setActiveView: (view: 'landing' | 'menu' | 'status' | 'kitchen') => void;
  setIsCartOpen: (isOpen: boolean) => void;

  // Cart Operations
  addToCart: (product: QRProduct) => void;
  updateCartQuantity: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  setSpecialInstructions: (notes: string) => void;

  // Order Operations
  placeOrder: () => QROrder;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  dismissReadyNotification: () => void;
}

// Helpers
const generateSessionToken = () => {
  const hex = Math.random().toString(16).substring(2, 9).toUpperCase();
  return `FJB-${hex}`;
};

const generateOrderToken = () => {
  const num = Math.floor(100 + Math.random() * 900);
  return `JB-${num}`;
};

// Cross-tab broadcast channel for real-time order updates
const broadcastChannel = typeof window !== 'undefined' && 'BroadcastChannel' in window
  ? new BroadcastChannel('fjb_order_channel')
  : null;

// Initial mock orders for demonstration in Kitchen Admin
const INITIAL_MOCK_ORDERS: QROrder[] = [
  {
    id: 'JB-108',
    sessionToken: 'FJB-9A2E8B1',
    tableId: 3,
    items: [
      {
        product: {
          id: 'cp-1',
          name: 'Green Supreme Elixir',
          category: 'cold-pressed',
          price: 249,
          calories: 120,
          protein: 4,
          volume: '350 ml',
          imageUrl: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b7?auto=format&fit=crop&w=600&q=80',
          description: 'Cold-pressed organic kale, green apple, cucumber.',
        },
        quantity: 2,
      },
    ],
    subtotal: 498,
    tax: 24.9,
    total: 522.9,
    status: 'Preparing',
    createdAt: new Date(Date.now() - 6 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'JB-104',
    sessionToken: 'FJB-4C7D1E9',
    tableId: 12,
    items: [
      {
        product: {
          id: 'pr-1',
          name: 'Monster Whey Hydrator',
          category: 'protein',
          price: 349,
          calories: 280,
          protein: 32,
          volume: '500 ml',
          imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
          description: 'Isolate whey protein, dark cocoa.',
        },
        quantity: 1,
      },
    ],
    subtotal: 349,
    tax: 17.45,
    total: 366.45,
    status: 'Ready',
    createdAt: new Date(Date.now() - 14 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    updatedAt: new Date().toISOString(),
  },
];

// Helper to load stored session
const loadStoredOrders = (): QROrder[] => {
  if (typeof window === 'undefined') return INITIAL_MOCK_ORDERS;
  try {
    const saved = localStorage.getItem('fjb_orders');
    return saved ? JSON.parse(saved) : INITIAL_MOCK_ORDERS;
  } catch {
    return INITIAL_MOCK_ORDERS;
  }
};

const loadStoredSession = () => {
  if (typeof window === 'undefined') return { token: generateSessionToken(), table: 6 };
  try {
    let token = localStorage.getItem('fjb_session_token');
    if (!token) {
      token = generateSessionToken();
      localStorage.setItem('fjb_session_token', token);
    }
    return { token, table: 6 };
  } catch {
    return { token: generateSessionToken(), table: 6 };
  }
};

export const useTableSessionStore = create<TableSessionState>((set, get) => {
  const saved = loadStoredSession();

  // Listen to broadcast channel events from Kitchen Admin
  if (broadcastChannel) {
    broadcastChannel.onmessage = (event) => {
      const { type, orderId, status } = event.data;
      if (type === 'STATUS_CHANGE') {
        const state = get();
        const updatedOrders = state.orders.map((o) =>
          o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
        );
        
        let newActiveOrder = state.activeOrder;
        let showNotification = false;
        let readyOrder = state.readyNotificationOrder;

        if (state.activeOrder && state.activeOrder.id === orderId) {
          newActiveOrder = { ...state.activeOrder, status };
          if (status === 'Ready') {
            showNotification = true;
            readyOrder = newActiveOrder;
          }
        }

        set({
          orders: updatedOrders,
          activeOrder: newActiveOrder,
          showReadyNotification: showNotification ? true : state.showReadyNotification,
          readyNotificationOrder: showNotification ? readyOrder : state.readyNotificationOrder,
        });

        localStorage.setItem('fjb_orders', JSON.stringify(updatedOrders));
      }
    };
  }

  return {
    tableId: saved.table,
    sessionToken: saved.token,
    isTableDetected: true,
    activeView: 'landing',

    cart: [],
    specialInstructions: '',
    isCartOpen: false,

    activeOrder: null,
    orders: loadStoredOrders(),
    showReadyNotification: false,
    readyNotificationOrder: null,

    initTableSession: (tableId: number) => {
      let sessionToken = localStorage.getItem('fjb_session_token');
      if (!sessionToken) {
        sessionToken = generateSessionToken();
        localStorage.setItem('fjb_session_token', sessionToken);
      }
      set({
        tableId,
        sessionToken,
        isTableDetected: true,
        activeView: 'landing',
      });
    },

    setTableId: (tableId: number) => {
      set({ tableId, isTableDetected: true });
    },

    setActiveView: (view) => set({ activeView: view }),

    setIsCartOpen: (isOpen) => set({ isCartOpen: isOpen }),

    addToCart: (product) => {
      set((state) => {
        const existing = state.cart.find((item) => item.product.id === product.id);
        if (existing) {
          return {
            cart: state.cart.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          };
        }
        return { cart: [...state.cart, { product, quantity: 1 }] };
      });
    },

    updateCartQuantity: (productId, delta) => {
      set((state) => ({
        cart: state.cart
          .map((item) => {
            if (item.product.id === productId) {
              const newQty = item.quantity + delta;
              return newQty > 0 ? { ...item, quantity: newQty } : null;
            }
            return item;
          })
          .filter(Boolean) as CartItem[],
      }));
    },

    removeFromCart: (productId) => {
      set((state) => ({
        cart: state.cart.filter((item) => item.product.id !== productId),
      }));
    },

    clearCart: () => set({ cart: [], specialInstructions: '' }),

    setSpecialInstructions: (notes) => set({ specialInstructions: notes }),

    placeOrder: () => {
      const state = get();
      const orderToken = generateOrderToken();
      const subtotal = state.cart.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      const tax = Math.round(subtotal * 0.05 * 100) / 100;
      const total = Math.round((subtotal + tax) * 100) / 100;

      const newOrder: QROrder = {
        id: orderToken,
        sessionToken: state.sessionToken,
        tableId: state.tableId,
        items: [...state.cart],
        subtotal,
        tax,
        total,
        specialInstructions: state.specialInstructions,
        status: 'Pending',
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        updatedAt: new Date().toISOString(),
      };

      const updatedOrders = [newOrder, ...state.orders];
      localStorage.setItem('fjb_orders', JSON.stringify(updatedOrders));

      // Broadcast order creation
      if (broadcastChannel) {
        broadcastChannel.postMessage({
          type: 'NEW_ORDER',
          order: newOrder,
        });
      }

      set({
        activeOrder: newOrder,
        orders: updatedOrders,
        cart: [],
        specialInstructions: '',
        isCartOpen: false,
        activeView: 'status',
      });

      return newOrder;
    },

    updateOrderStatus: (orderId, status) => {
      set((state) => {
        const updatedOrders = state.orders.map((o) =>
          o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
        );

        let newActive = state.activeOrder;
        let showNotify = false;
        let readyOrder = state.readyNotificationOrder;

        if (state.activeOrder && state.activeOrder.id === orderId) {
          newActive = { ...state.activeOrder, status };
          if (status === 'Ready') {
            showNotify = true;
            readyOrder = newActive;
          }
        }

        localStorage.setItem('fjb_orders', JSON.stringify(updatedOrders));

        // Notify broadcast channel
        if (broadcastChannel) {
          broadcastChannel.postMessage({
            type: 'STATUS_CHANGE',
            orderId,
            status,
          });
        }

        return {
          orders: updatedOrders,
          activeOrder: newActive,
          showReadyNotification: showNotify ? true : state.showReadyNotification,
          readyNotificationOrder: showNotify ? readyOrder : state.readyNotificationOrder,
        };
      });
    },

    dismissReadyNotification: () => {
      set({ showReadyNotification: false, readyNotificationOrder: null });
    },
  };
});
