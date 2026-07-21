import { Telegraf } from "telegraf";

const bot = new Telegraf(process.env.BOT_TOKEN);

export async function sendBookingNotification(telegramId, booking) {
  try {
    await bot.telegram.sendMessage(
      telegramId,
      `
✅ Booking Created Successfully!

🛎 Service:
${booking.service_name}


📅 Date:
${booking.booking_date}


⏰ Time:
${booking.booking_time}


💰 Price:
${booking.price} ETB


📌 Status:
Pending


Thank you for using our service.
`,
    );
  } catch (error) {
    console.error("Telegram notification failed:", error.message);
  }
}
