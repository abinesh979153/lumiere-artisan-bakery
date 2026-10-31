import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, OrderDetails } from '../types/bakery';
import { cartApi } from '../services/api';

interface CartContextType {
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number, specialInstructions?: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  freeShippingThreshold: number;
  amountUntilFreeShipping: number;
  isFreeShipping: boolean;
  selectedProductForModal: Product | null;
  setSelectedProductForModal: (product: Product | null) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  lastCompletedOrder: OrderDetails | null;
  setLastCompletedOrder: (order: OrderDetails | null) => void;
  activeOrderForPayment: OrderDetails | null;
  setActiveOrderForPayment: (order: OrderDetails | null) => void;
  isPaymentModalOpen: boolean;
  setIsPaymentModalOpen: (open: boolean) => void;
  activeOrderForTracking: OrderDetails | null;
  setActiveOrderForTracking: (order: OrderDetails | null) => void;
  isTrackingModalOpen: boolean;
  setIsTrackingModalOpen: (open: boolean) => void;
  notificationMessage: string | null;
  setNotificationMessage: (msg: string | null) => void;
  refreshCartFromBackend: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = 'lumiere_artisan_cart_v1';
const FREE_SHIPPING_THRESHOLD = 45.00;
const STANDARD_DELIVERY_FEE = 4.50;

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [lastCompletedOrder, setLastCompletedOrder] = useState<OrderDetails | null>(null);
  const [activeOrderForPayment, setActiveOrderForPayment] = useState<OrderDetails | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [activeOrderForTracking, setActiveOrderForTracking] = useState<OrderDetails | null>(null);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState<string | null>(null);

  // Sync with localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  // Toast notification dismissal
  useEffect(() => {
    if (notificationMessage) {
      const timer = setTimeout(() => {
        setNotificationMessage(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [notificationMessage]);

  const refreshCartFromBackend = async () => {
    const token = localStorage.getItem('lumiere_token');
    if (!token) return;

    try {
      const data = await cartApi.getCart();
      if (data.success && data.cart?.items) {
        const mappedItems: CartItem[] = data.cart.items.map((i: any) => ({
          _id: i._id,
          product: i.product,
          quantity: i.quantity,
          specialInstructions: i.specialInstructions,
          price: i.price,
          itemTotal: i.itemTotal,
          isOutOfStock: i.isOutOfStock,
        }));
        setCart(mappedItems);
      }
    } catch {
      // Offline fallback: keep local cart
    }
  };

  const addToCart = (product: Product, quantity: number = 1, specialInstructions?: string) => {
    const prodId = product._id || product.id;

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => (item.product._id || item.product.id) === prodId
      );
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
          specialInstructions: specialInstructions || next[existingIndex].specialInstructions,
        };
        return next;
      }
      return [...prev, { product, quantity, specialInstructions }];
    });

    setNotificationMessage(`Added "${product.name}" to your order.`);

    // If logged in, push to backend cart
    const token = localStorage.getItem('lumiere_token');
    if (token && prodId) {
      cartApi.addToCart(prodId, quantity, specialInstructions).catch(() => {});
    }
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart((prev) =>
      prev.map((item) =>
        (item.product._id || item.product.id) === productId ? { ...item, quantity } : item
      )
    );

    const token = localStorage.getItem('lumiere_token');
    if (token) {
      const currentItem = cart.find(
        (i) => (i.product._id || i.product.id) === productId
      );
      if (currentItem?._id) {
        cartApi.updateCartItem(currentItem._id, quantity).catch(() => {});
      }
    }
  };

  const removeFromCart = (productId: string) => {
    const itemToRemove = cart.find(
      (item) => (item.product._id || item.product.id) === productId
    );

    setCart((prev) =>
      prev.filter((item) => (item.product._id || item.product.id) !== productId)
    );

    const token = localStorage.getItem('lumiere_token');
    if (token && itemToRemove?._id) {
      cartApi.removeFromCart(itemToRemove._id).catch(() => {});
    }
  };

  const clearCart = () => {
    setCart([]);
    const token = localStorage.getItem('lumiere_token');
    if (token) {
      cartApi.clearCart().catch(() => {});
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const amountUntilFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const deliveryFee = cart.length === 0 || isFreeShipping ? 0 : STANDARD_DELIVERY_FEE;

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        subtotal,
        deliveryFee,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        amountUntilFreeShipping,
        isFreeShipping,
        selectedProductForModal,
        setSelectedProductForModal,
        isCheckoutOpen,
        setIsCheckoutOpen,
        lastCompletedOrder,
        setLastCompletedOrder,
        activeOrderForPayment,
        setActiveOrderForPayment,
        isPaymentModalOpen,
        setIsPaymentModalOpen,
        activeOrderForTracking,
        setActiveOrderForTracking,
        isTrackingModalOpen,
        setIsTrackingModalOpen,
        notificationMessage,
        setNotificationMessage,
        refreshCartFromBackend,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
