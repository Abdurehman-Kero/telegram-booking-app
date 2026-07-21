import { bookService, fetchBookings } from "../services/bookingService.js";

import pool from "../database/db.js";
import { sendBookingNotification } from "../services/telegramService.js";
export async function createBooking(req, res) {
  try {
    const { user_id, service_id, booking_date, booking_time } = req.body;

    // Check date is not in the past

    const today = new Date().toISOString().split("T")[0];

    if (booking_date < today) {
      return res.status(400).json({
        message: "Cannot book a past date",
      });
    }

    // Check duplicate booking

    const [existing] = await pool.query(
      `
      SELECT *
      FROM bookings

      WHERE booking_date=?

      AND booking_time=?

      AND status != 'cancelled'
      `,
      [booking_date, booking_time],
    );

    if (existing.length > 0) {
      return res.status(400).json({
        message: "This time slot is already booked",
      });
    }

    // Create booking

    const [result] = await pool.query(
      `
      INSERT INTO bookings

      (
        user_id,
        service_id,
        booking_date,
        booking_time
      )

      VALUES (?,?,?,?)

      `,
      [user_id, service_id, booking_date, booking_time],
    );

    // Get user telegram information

    const [users] = await pool.query(
      `
      SELECT telegram_id
      FROM users
      WHERE id=?
      `,
      [user_id],
    );

    // Get service information

    const [services] = await pool.query(
      `
      SELECT 
      name,
      price

      FROM services

      WHERE id=?

      `,
      [service_id],
    );

    const user = users[0];

    const service = services[0];

    // Send Telegram notification

    if (user?.telegram_id) {
      await sendBookingNotification(
        user.telegram_id,

        {
          service_name: service.name,

          booking_date,

          booking_time,

          price: service.price,
        },
      );
    }

    res.json({
      message: "Booking created",

      id: result.insertId,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
}
export async function getAvailableTimes(req, res) {
  try {
    const { date } = req.params;

    const allTimes = [
      "09:00",

      "10:00",

      "11:00",

      "12:00",

      "14:00",

      "15:00",

      "16:00",
    ];

    const [booked] = await pool.query(
      `
            SELECT booking_time
            FROM bookings

            WHERE booking_date=?

            AND status != 'cancelled'
            `,

      [date],
    );

    const bookedTimes = booked.map((item) => item.booking_time.slice(0, 5));

    const availableTimes = allTimes.filter(
      (time) => !bookedTimes.includes(time),
    );

    res.json(availableTimes);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}
export async function getBookings(req, res) {
  try {
    const { userId } = req.params;

    const bookings = await fetchBookings(userId);

    res.json(bookings);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}
