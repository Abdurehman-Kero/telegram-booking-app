import pool from "../database/db.js";

export async function findUserByTelegramId(telegramId) {
  const [rows] = await pool.query("SELECT * FROM users WHERE telegram_id = ?", [
    telegramId,
  ]);

  return rows;
}

export async function createUser(user) {
  const [result] = await pool.query(
    `
        INSERT INTO users
        (
            telegram_id,
            username,
            first_name
        )
        VALUES (?, ?, ?)
        `,
    [user.telegram_id, user.username, user.first_name],
  );

  return result;
}
