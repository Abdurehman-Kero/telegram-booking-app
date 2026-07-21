import pool from "../database/db.js";

export async function getDashboardStats(req, res) {
  try {
    const [[users]] = await pool.query(
      "SELECT COUNT(*) AS totalUsers FROM users",
    );

    const [[bookings]] = await pool.query(
      "SELECT COUNT(*) AS totalBookings FROM bookings",
    );

    const [[pending]] = await pool.query(
      "SELECT COUNT(*) AS pendingBookings FROM bookings WHERE status='pending'",
    );

    const [[services]] = await pool.query(
      "SELECT COUNT(*) AS totalServices FROM services",
    );

    res.json({
      totalUsers: users.totalUsers,

      totalBookings: bookings.totalBookings,

      pendingBookings: pending.pendingBookings,

      totalServices: services.totalServices,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}
