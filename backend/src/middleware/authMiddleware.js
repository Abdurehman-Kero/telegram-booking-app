import pool from "../database/db.js";

export async function verifyAdmin(req, res, next) {
  try {
    const userId = req.headers["user-id"];

    if (!userId) {
      return res.status(401).json({
        message: "User ID required",
      });
    }

    const [rows] = await pool.query(
      `
                SELECT role
                FROM users
                WHERE id = ?
                `,
      [userId],
    );

    const user = rows[0];

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.role !== "admin") {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    next();
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}
