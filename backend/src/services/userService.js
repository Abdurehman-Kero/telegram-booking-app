import { findUserByTelegramId, createUser } from "../models/userModel.js";

export async function registerTelegramUser(userData) {
  const { telegram_id, username, first_name } = userData;

  const existingUsers = await findUserByTelegramId(telegram_id);

  if (existingUsers.length > 0) {
    return existingUsers[0];
  }

  const result = await createUser({
    telegram_id,
    username,
    first_name,
  });

  return {
    id: result.insertId,
    telegram_id,
    username,
    first_name,
  };
}
