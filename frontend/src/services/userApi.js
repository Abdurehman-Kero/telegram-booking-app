import api from "./api";

export async function registerTelegramUser(user) {
  const response = await api.post("/users/register", {
    telegram_id: user.id,
    username: user.username,
    first_name: user.first_name,
  });

  return response.data;
}
