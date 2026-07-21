import TelegramBot from "node-telegram-bot-api";

const bot = new TelegramBot(process.env.BOT_TOKEN);

export async function sendMessage(telegramId, message) {
  try {
    await bot.sendMessage(telegramId, message);
  } catch (error) {
    console.error(error.message);
  }
}
