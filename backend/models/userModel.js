const db = require('../database');

const User = {
  async create(userData) {
    const [result] = await db.execute(
      'INSERT INTO users (nama, email, password) VALUES (?, ?, ?)',
      [userData.nama, userData.email, userData.password]
    );
    return result;
  },

  async findByEmail(email) {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  },

  async findByName(nama) {
    const [rows] = await db.execute('SELECT * FROM users WHERE nama = ?', [nama]);
    return rows[0];
  },

  async findById(id) {
    const [rows] = await db.execute('SELECT id, nama, email, created_at FROM users WHERE id = ?', [id]);
    return rows[0];
  }
};

module.exports = User;
