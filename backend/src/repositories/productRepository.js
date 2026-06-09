const pool = require('../config/database');

const productRepository = {
  async findAll() {
    // Database query will be implemented later
    return { message: 'Product repository - findAll method' };
  },

  async findById(productId) {
    // Database query will be implemented later
    return { message: 'Product repository - findById method' };
  },
};

module.exports = productRepository;
