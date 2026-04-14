// context/CartContext.jsx
import { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import { ordersAPI } from '../lib/supabase';

const CartContext = createContext();

const CART_STORAGE_KEY = 'ajr_cart';

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderStep, setOrderStep] = useState('cart');
  const [orderDetails, setOrderDetails] = useState({
    customerName: '',
    phone: '',
    email: '',
    address: '',
    deliveryMethod: 'pickup',
    paymentMethod: 'cash',
    comment: '',
  });

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = useCallback((dish, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === dish.id);
      if (existing) {
        return prev.map(item =>
          item.id === dish.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { ...dish, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setOrderStep('cart');
    setOrderDetails({
      customerName: '',
      phone: '',
      email: '',
      address: '',
      deliveryMethod: 'pickup',
      paymentMethod: 'cash',
      comment: '',
    });
  }, []);

  const getTotalPrice = useCallback(() => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace(/[^\d]/g, ''));
      return total + (price * item.quantity);
    }, 0);
  }, [cartItems]);

  const getTotalItems = useCallback(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  const updateOrderDetails = useCallback((details) => {
    setOrderDetails(prev => ({ ...prev, ...details }));
  }, []);

  const nextStep = useCallback(() => {
    setOrderStep(prev => {
      if (prev === 'cart') return 'details';
      if (prev === 'details') return 'payment';
      if (prev === 'payment') return 'confirmation';
      return prev;
    });
  }, []);

  const prevStep = useCallback(() => {
    setOrderStep(prev => {
      if (prev === 'confirmation') return 'payment';
      if (prev === 'payment') return 'details';
      if (prev === 'details') return 'cart';
      return prev;
    });
  }, []);

  const submitOrder = useCallback(async () => {
    setIsProcessing(true);
    try {
      const orderData = {
        total_price: getTotalPrice(),
        items: cartItems.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        customer: orderDetails,
      };
      const result = await ordersAPI.create(orderData);
      if (result.success) {
        clearCart();
        return { success: true, orderId: result.data.id };
      }
      throw new Error(result.error);
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setIsProcessing(false);
    }
  }, [cartItems, getTotalPrice, orderDetails, clearCart]);

  const value = useMemo(() => ({
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems,
    isCartOpen,
    setIsCartOpen,
    orderStep,
    setOrderStep,
    orderDetails,
    updateOrderDetails,
    nextStep,
    prevStep,
    submitOrder,
    isProcessing,
  }), [cartItems, addToCart, removeFromCart, updateQuantity, clearCart, 
      getTotalPrice, getTotalItems, isCartOpen, orderStep, orderDetails, 
      updateOrderDetails, nextStep, prevStep, submitOrder, isProcessing]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}