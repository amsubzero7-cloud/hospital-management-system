const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async create(userData) {
    const { username, password, email, role_id } = userData;
    const hashedPassword = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS) || 10);

    const result = await db.query(
      'INSERT INTO users (username, password, email, role_id) VALUES ($1, $2, $3, $4) RETURNING *',
      [username, hashedPassword, email, role_id]
    );

    return result.rows[0];
  }

  static async findByUsername(username) {
    const result = await db.query(
      'SELECT u.*, r.role_name FROM users u LEFT JOIN roles r ON u.role_id = r.role_id WHERE username = $1',
      [username]
    );
    return result.rows[0];
  }

  static async findById(userId) {
    const result = await db.query(
      'SELECT u.*, r.role_name FROM users u LEFT JOIN roles r ON u.role_id = r.role_id WHERE u.user_id = $1',
      [userId]
    );
    return result.rows[0];
  }

  static async verifyPassword(password, hashedPassword) {
    return bcrypt.compare(password, hashedPassword);
  }

  static async update(userId, updates) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    for (const [key, value] of Object.entries(updates)) {
      fields.push(`${key} = $${paramCount}`);
      values.push(value);
      paramCount++;
    }

    values.push(userId);
    const query = `UPDATE users SET ${fields.join(', ')} WHERE user_id = $${paramCount} RETURNING *`;

    const result = await db.query(query, values);
    return result.rows[0];
  }
}

module.exports = User;
