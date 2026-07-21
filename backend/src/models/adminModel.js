import pool from "../database/db.js";

export async function getAllBookings() {
  const [rows] = await pool.query(
    `
        SELECT

        b.id,

        u.username,

        u.first_name,

        s.name AS service_name,

        s.price,

        b.booking_date,

        b.booking_time,

        b.status


        FROM bookings b


        JOIN users u

        ON b.user_id = u.id


        JOIN services s

        ON b.service_id = s.id


        ORDER BY b.created_at DESC

        `,
  );

  return rows;
}

export async function updateBookingStatus(id, status) {
  await pool.query(
    `
        UPDATE bookings

        SET status = ?

        WHERE id = ?

        `,

    [status, id],
  );
}
