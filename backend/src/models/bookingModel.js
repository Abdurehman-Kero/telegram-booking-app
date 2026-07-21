import pool from "../database/db.js";

export async function findUserById(userId) {
  const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [userId]);

  return rows[0];
}

export async function findServiceById(serviceId) {
  const [rows] = await pool.query("SELECT * FROM services WHERE id = ?", [
    serviceId,
  ]);

  return rows[0];
}

export async function createBooking(booking) {
  const [result] = await pool.query(
    `INSERT INTO bookings
        (user_id, service_id, booking_date, booking_time)
        VALUES (?, ?, ?, ?)`,
    [
      booking.user_id,
      booking.service_id,
      booking.booking_date,
      booking.booking_time,
    ],
  );

  return result;
}

export async function getBookingsByUser(userId) {
  const [rows] = await pool.query(
    `SELECT
            b.id,
            s.name AS service_name,
            s.price,
            b.booking_date,
            b.booking_time,
            b.status
         FROM bookings b
         JOIN services s
           ON b.service_id = s.id
         WHERE b.user_id = ?
         ORDER BY b.booking_date DESC, b.booking_time DESC`,
    [userId],
  );

  return rows;
}
