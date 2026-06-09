import axios from './axios';

export const productAPI = {
  getAllProducts: async () => {
    const response = await axios.get('/products');
    return response.data;
  },

  getProductById: async (id) => {
    const response = await axios.get(`/products/${id}`);
    return response.data;
  },
};
