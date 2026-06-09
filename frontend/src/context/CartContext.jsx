import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { cartAPI } from '../api/cartAPI';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!user) return;

    setLoading(true);
    try {
      const response = await cartAPI.getCart();
      setCart(response.data.items);
      setTotal(response.data.total);
    } catch {
      setCart([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCart([]);
      setTotal(0);
    }
  }, [user, fetchCart]);

  const updateCartState = (data) => {
    setCart(data.items);
    setTotal(data.total);
  };

  const addToCart = async (productId, quantity = 1) => {
    const response = await cartAPI.addToCart(productId, quantity);
    updateCartState(response.data);
    return response;
  };

  const updateCartItem = async (itemId, quantity) => {
    const response = await cartAPI.updateCartItem(itemId, quantity);
    updateCartState(response.data);
    return response;
  };

  const removeFromCart = async (itemId) => {
    const response = await cartAPI.removeFromCart(itemId);
    updateCartState(response.data);
    return response;
  };

  const clearCart = async () => {
    const response = await cartAPI.clearCart();
    updateCartState(response.data);
    return response;
  };

  const getCartTotal = () => total;

  const value = {
    cart,
    loading,
    fetchCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    getCartTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
