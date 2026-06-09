const pool = require('../config/database');

const cartRepository = {
  async findCartByUserId(userId) {
    const [rows] = await pool.execute(
      `SELECT ci.id, ci.product_id, ci.quantity,
              p.name, p.price, p.image_url, p.stock, p.category
       FROM cart_items ci
       JOIN products p ON ci.product_id = p.id
       WHERE ci.user_id = ?
       ORDER BY ci.created_at ASC`,
      [userId]
    );
    return rows;
  },

  async findCartItemById(cartItemId) {
    const [rows] = await pool.execute(
      `SELECT ci.id, ci.user_id, ci.product_id, ci.quantity,
              p.name, p.price, p.image_url, p.stock, p.category
       FROM cart_items ci
       JOIN products p ON ci.product_id = p.id
       WHERE ci.id = ?`,
      [cartItemId]
    );
    return rows[0] || null;
  },

  async addItem(userId, productId, quantity) {
    await pool.execute(
      `INSERT INTO cart_items (user_id, product_id, quantity)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)`,
      [userId, productId, quantity]
    );
  },

  async updateItem(cartItemId, quantity) {
    await pool.execute(
      'UPDATE cart_items SET quantity = ? WHERE id = ?',
      [quantity, cartItemId]
    );
  },

  async removeItem(cartItemId) {
    await pool.execute('DELETE FROM cart_items WHERE id = ?', [cartItemId]);
  },

  async clearCart(userId) {
    await pool.execute('DELETE FROM cart_items WHERE user_id = ?', [userId]);
  },
};

module.exports = cartRepository;
