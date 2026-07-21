import { findUserByTelegramId, createUser } from "../models/userModel.js";

export async function registerUser(req, res) {
  try {
    const { telegram_id, username, first_name } = req.body;

    const users = await findUserByTelegramId(telegram_id);

    if (users.length > 0) {
      return res.json(users[0]);
    }

    const result = await createUser({
      telegram_id,
      username,
      first_name,
    });

    res.status(201).json({
      id: result.insertId,
      telegram_id,
      username,
      first_name,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
}
