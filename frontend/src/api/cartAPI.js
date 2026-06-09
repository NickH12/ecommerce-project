import axios from './axios';

export const cartAPI = {
  getCart: async () => {
    const response = await axios.get('/cart');
    return response.data;
  },

  addToCart: async (productId, quantity) => {
    const response = await axios.post('/cart/items', { productId, quantity });
    return response.data;
  },

  updateCartItem: async (itemId, quantity) => {
    const response = await axios.put(`/cart/items/${itemId}`, { quantity });
    return response.data;
  },

  removeFromCart: async (itemId) => {
    const response = await axios.delete(`/cart/items/${itemId}`);
    return response.data;
  },

  clearCart: async () => {
    const response = await axios.delete('/cart');
    return response.data;
  },
};
