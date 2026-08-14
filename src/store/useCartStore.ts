import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../data/products';
import { BUSINESS_INFO } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  deliveryMethod: 'Delivery' | 'Pickup';
  address: string;
  notes: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface CartStore {
  cart: CartItem[];
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  selectedProduct: Product | null;
  searchQuery: string;
  selectedCategory: string;
  customerInfo: CustomerInfo;
  toasts: ToastMessage[];

  // Actions
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setIsCartOpen: (open: boolean) => void;
  setIsCheckoutOpen: (open: boolean) => void;
  setSelectedProduct: (product: Product | null) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  setCustomerInfo: (info: Partial<CustomerInfo>) => void;
  addToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;

  // Computed / Helper
  getTotalItems: () => number;
  getSubtotal: () => number;
  generateWhatsAppLink: (directProduct?: { product: Product; quantity: number }, customCustomer?: CustomerInfo) => string;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: [],
      isCartOpen: false,
      isCheckoutOpen: false,
      selectedProduct: null,
      searchQuery: '',
      selectedCategory: 'All',
      customerInfo: {
        name: '',
        phone: '',
        deliveryMethod: 'Delivery',
        address: '',
        notes: ''
      },
      toasts: [],

      addToCart: (product: Product, quantity = 1) => {
        set((state) => {
          const existingIndex = state.cart.findIndex((item: CartItem) => item.product.id === product.id);
          let newCart: CartItem[];
          
          if (existingIndex > -1) {
            newCart = [...state.cart];
            newCart[existingIndex].quantity += quantity;
          } else {
            newCart = [...state.cart, { product, quantity }];
          }

          return { cart: newCart, isCartOpen: true };
        });

        get().addToast(`Added "${product.name}" to cart!`, 'success');
      },

      removeFromCart: (productId: string) => {
        set((state) => {
          const removedItem = state.cart.find((item: CartItem) => item.product.id === productId);
          if (removedItem) {
            get().addToast(`Removed "${removedItem.product.name}" from cart.`, 'info');
          }
          return { cart: state.cart.filter((item: CartItem) => item.product.id !== productId) };
        });
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set((state) => ({
          cart: state.cart.map((item: CartItem) =>
            item.product.id === productId ? { ...item, quantity } : item
          )
        }));
      },

      clearCart: () => set({ cart: [] }),
      
      setIsCartOpen: (open: boolean) => set({ isCartOpen: open }),
      setIsCheckoutOpen: (open: boolean) => set({ isCheckoutOpen: open }),
      setSelectedProduct: (product: Product | null) => set({ selectedProduct: product }),
      setSearchQuery: (query: string) => set({ searchQuery: query }),
      setSelectedCategory: (category: string) => set({ selectedCategory: category }),
      
      setCustomerInfo: (info: Partial<CustomerInfo>) => set((state) => ({
        customerInfo: { ...state.customerInfo, ...info }
      })),

      addToast: (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
        const id = Math.random().toString(36).substring(2, 9);
        set((state) => ({
          toasts: [...state.toasts, { id, message, type }]
        }));

        setTimeout(() => {
          get().removeToast(id);
        }, 3500);
      },

      removeToast: (id: string) => {
        set((state) => ({
          toasts: state.toasts.filter((t: ToastMessage) => t.id !== id)
        }));
      },

      getTotalItems: () => {
        return get().cart.reduce((total: number, item: CartItem) => total + item.quantity, 0);
      },

      getSubtotal: () => {
        return get().cart.reduce((total: number, item: CartItem) => total + (item.product.price * item.quantity), 0);
      },

      generateWhatsAppLink: (directProduct?: { product: Product; quantity: number }, customCustomer?: CustomerInfo) => {
        const info = customCustomer || get().customerInfo;
        const items = directProduct 
          ? [{ product: directProduct.product, quantity: directProduct.quantity }]
          : get().cart;

        const subtotal = items.reduce((sum: number, i: CartItem) => sum + (i.product.price * i.quantity), 0);
        const formatPrice = (amt: number) => `₦${amt.toLocaleString()}`;

        const itemsList = items
          .map((i: CartItem) => `• ${i.quantity}x ${i.product.name} (${i.product.size}) - ${formatPrice(i.product.price * i.quantity)}`)
          .join('\n');

        const messageText = 
`🛍️ *NEW ORDER - ${BUSINESS_INFO.name}*
--------------------------------
👤 *Customer Details:*
• Name: ${info.name || 'Not specified'}
• Phone: ${info.phone || 'Not specified'}
• Mode: ${info.deliveryMethod}
• Address/Pickup Location: ${info.address || (info.deliveryMethod === 'Pickup' ? 'Store Self-Pickup' : 'Not provided')}
• Notes: ${info.notes || 'None'}

🛒 *Order Items:*
${itemsList}

💵 *Total Amount:* ${formatPrice(subtotal)}
--------------------------------
Thank you for choosing OMASOK! Clean & Disinfect with Confidence.`;

        const encodedMessage = encodeURIComponent(messageText);
        return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodedMessage}`;
      }
    }),
    {
      name: 'omasok-cart-storage',
      partialize: (state) => ({
        cart: state.cart,
        customerInfo: state.customerInfo
      })
    }
  )
);
