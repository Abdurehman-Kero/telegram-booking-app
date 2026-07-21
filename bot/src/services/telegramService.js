import { bot } from "../index.js";

export async function sendTelegramMessage(telegramId, message) {
  try {
    await bot.telegram.sendMessage(telegramId, message);

    console.log("Telegram notification sent");
  } catch (error) {
    console.error("Telegram notification failed", error.message);
  }
}
