const db = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class Appointment {
  static async create(appointmentData) {
    const appointment_id = uuidv4();
    const { patient_id, doctor_id, appointment_date, appointment_time, reason, status = 'scheduled' } = appointmentData;

    const result = await db.query(
      `INSERT INTO appointments (appointment_id, patient_id, doctor_id, appointment_date, appointment_time, reason, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [appointment_id, patient_id, doctor_id, appointment_date, appointment_time, reason, status]
    );

    return result.rows[0];
  }

  static async findById(appointmentId) {
    const result = await db.query(
      `SELECT a.*, p.first_name, p.last_name, d.specialization 
       FROM appointments a 
       JOIN patients p ON a.patient_id = p.patient_id 
       JOIN doctors d ON a.doctor_id = d.doctor_id 
       WHERE a.appointment_id = $1`,
      [appointmentId]
    );
    return result.rows[0];
  }

  static async findByPatient(patientId, limit = 50, offset = 0) {
    const result = await db.query(
      `SELECT a.*, d.specialization FROM appointments a 
       JOIN doctors d ON a.doctor_id = d.doctor_id 
       WHERE a.patient_id = $1 ORDER BY a.appointment_date DESC LIMIT $2 OFFSET $3`,
      [patientId, limit, offset]
    );
    return result.rows;
  }

  static async findByDoctor(doctorId, limit = 50, offset = 0) {
    const result = await db.query(
      `SELECT a.*, p.first_name, p.last_name FROM appointments a 
       JOIN patients p ON a.patient_id = p.patient_id 
       WHERE a.doctor_id = $1 ORDER BY a.appointment_date DESC LIMIT $2 OFFSET $3`,
      [doctorId, limit, offset]
    );
    return result.rows;
  }

  static async update(appointmentId, updates) {
    const fields = [];
    const values = [];
    let paramCount = 1;

    for (const [key, value] of Object.entries(updates)) {
      fields.push(`${key} = $${paramCount}`);
      values.push(value);
      paramCount++;
    }

    values.push(appointmentId);
    const query = `UPDATE appointments SET ${fields.join(', ')} WHERE appointment_id = $${paramCount} RETURNING *`;

    const result = await db.query(query, values);
    return result.rows[0];
  }
}

module.exports = Appointment;
