const pool = require('../config/database');

const orderRepository = {
  async createOrderFromCart(userId, shippingAddress, cartItems) {
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();

      const totalAmount = cartItems.reduce(
        (sum, item) => sum + parseFloat(item.price) * item.quantity,
        0
      );

      const [orderResult] = await connection.execute(
        'INSERT INTO orders (user_id, total_amount, shipping_address) VALUES (?, ?, ?)',
        [userId, totalAmount, shippingAddress]
      );
      const orderId = orderResult.insertId;

      for (const item of cartItems) {
        await connection.execute(
          'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
          [orderId, item.product_id, item.quantity, item.price]
        );
      }

      await connection.execute('DELETE FROM cart_items WHERE user_id = ?', [userId]);

      await connection.commit();
      return orderId;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  },

  async findOrdersByUserId(userId) {
    const [rows] = await pool.execute(
      `SELECT o.id, o.total_amount, o.status, o.shipping_address, o.created_at,
              COUNT(oi.id) AS item_count
       FROM orders o
       LEFT JOIN order_items oi ON oi.order_id = o.id
       WHERE o.user_id = ?
       GROUP BY o.id
       ORDER BY o.created_at DESC`,
      [userId]
    );
    return rows;
  },

  async findOrderById(orderId) {
    const [rows] = await pool.execute(
      'SELECT id, user_id, total_amount, status, shipping_address, created_at, updated_at FROM orders WHERE id = ?',
      [orderId]
    );
    return rows[0] || null;
  },

  async findOrderItemsByOrderId(orderId) {
    const [rows] = await pool.execute(
      `SELECT oi.id, oi.product_id, oi.quantity, oi.price,
              p.name, p.image_url
       FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = ?`,
      [orderId]
    );
    return rows;
  },
};

module.exports = orderRepository;
