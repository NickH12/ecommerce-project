const pool = require('../config/database');

const productRepository = {
  async findAll() {
    const [rows] = await pool.execute(
      'SELECT id, name, description, price, image_url, category, stock, created_at, updated_at FROM products ORDER BY name ASC'
    );
    return rows;
  },

  async findById(productId) {
    const [rows] = await pool.execute(
      'SELECT id, name, description, price, image_url, category, stock, created_at, updated_at FROM products WHERE id = ?',
      [productId]
    );
    return rows[0] || null;
  },
};

module.exports = productRepository;
