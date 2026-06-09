import React, { createContext, useState, useContext, useEffect } from 'react';
import { cartAPI } from '../api/cartAPI';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    // Implementation will be added later
    console.log('Fetch cart function - to be implemented');
  };

  const addToCart = async (productId, quantity) => {
    // Implementation will be added later
    console.log('Add to cart function - to be implemented');
  };

  const updateCartItem = async (itemId, quantity) => {
    // Implementation will be added later
    console.log('Update cart item function - to be implemented');
  };

  const removeFromCart = async (itemId) => {
    // Implementation will be added later
    console.log('Remove from cart function - to be implemented');
  };

  const clearCart = async () => {
    // Implementation will be added later
    console.log('Clear cart function - to be implemented');
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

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
