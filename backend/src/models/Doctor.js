const db = require('../config/database');

class Doctor {
  static async create(doctorData) {
    const { user_id, specialization, qualification, experience, phone, department } = doctorData;

    const result = await db.query(
      `INSERT INTO doctors (user_id, specialization, qualification, experience, phone, department)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [user_id, specialization, qualification, experience, phone, department]
    );

    return result.rows[0];
  }

  static async findById(doctorId) {
    const result = await db.query(
      'SELECT d.*, u.username, u.email FROM doctors d JOIN users u ON d.user_id = u.user_id WHERE d.doctor_id = $1',
      [doctorId]
    );
    return result.rows[0];
  }

  static async findAll(limit = 50, offset = 0) {
    const result = await db.query(
      `SELECT d.*, u.username, u.email FROM doctors d 
       JOIN users u ON d.user_id = u.user_id 
       ORDER BY d.created_at DESC LIMIT $1 OFFSET $2`,
      [limit, offset]
    );
    return result.rows;
  }

  static async findBySpecialization(specialization) {
    const result = await db.query(
      `SELECT d.*, u.username, u.email FROM doctors d 
       JOIN users u ON d.user_id = u.user_id 
       WHERE d.specialization = $1`,
      [specialization]
    );
    return result.rows;
  }
}

module.exports = Doctor;
