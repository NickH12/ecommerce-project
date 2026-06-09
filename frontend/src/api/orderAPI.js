import axios from './axios';

export const orderAPI = {
  createOrder: async (orderData) => {
    const response = await axios.post('/orders', orderData);
    return response.data;
  },

  getUserOrders: async () => {
    const response = await axios.get('/orders');
    return response.data;
  },

  getOrderById: async (id) => {
    const response = await axios.get(`/orders/${id}`);
    return response.data;
  },
};
