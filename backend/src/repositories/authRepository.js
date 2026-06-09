const pool = require('../config/database');

const authRepository = {
  async createUser({ email, password, firstName, lastName }) {
    const [result] = await pool.execute(
      'INSERT INTO users (email, password, first_name, last_name) VALUES (?, ?, ?, ?)',
      [email, password, firstName, lastName]
    );
    return result.insertId;
  },

  async findUserByEmail(email) {
    const [rows] = await pool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  },

  async findUserById(userId) {
    const [rows] = await pool.execute(
      'SELECT id, email, first_name, last_name, created_at FROM users WHERE id = ?',
      [userId]
    );
    return rows[0] || null;
  },
};

module.exports = authRepository;
