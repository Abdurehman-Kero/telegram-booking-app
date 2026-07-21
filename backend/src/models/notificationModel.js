import pool from "../database/db.js";

export async function getBookingDetails(id) {
  const [rows] = await pool.query(
    `
SELECT

u.telegram_id,
u.first_name,

s.name AS service_name,

b.booking_date,
b.booking_time

FROM bookings b


JOIN users u
ON b.user_id=u.id


JOIN services s
ON b.service_id=s.id


WHERE b.id=?

`,

    [id],
  );

  return rows[0];
}
