const db = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class Patient {
  static async create(patientData) {
    const patient_id = uuidv4();
    const { first_name, last_name, dob, gender, address, phone, email, emergency_contact } = patientData;

    const result = await db.query(
      `INSERT INTO patients (patient_id, first_name, last_name, dob, gender, address, phone, email, emergency_contact)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
      [patient_id, first_name, last_name, dob, gender, address, phone, email, emergency_contact]
    );

    return result.rows[0];
  }

  static async findById(patientId) {
    const result = await db.query(
      'SELECT * FROM patients WHERE patient_id = $1',
      [patientId]
    );
    return result.rows[0];
  }

  static async findAll(limit = 50, offset = 0) {
    const result = await db.query(
      'SELECT * FROM patients ORDER BY created_at DESC LIMIT $1 OFFSET $2',
      [limit, offset]
    );
    return result.rows;
  }

  static async update(patientId, updates) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    for (const [key, value] of Object.entries(updates)) {
      fields.push(`${key} = $${paramCount}`);
      values.push(value);
      paramCount++;
    }

    values.push(patientId);
    const query = `UPDATE patients SET ${fields.join(', ')} WHERE patient_id = $${paramCount} RETURNING *`;

    const result = await db.query(query, values);
    return result.rows[0];
  }

  static async delete(patientId) {
    await db.query('DELETE FROM patients WHERE patient_id = $1', [patientId]);
  }
}

module.exports = Patient;
