import { Markup } from "telegraf";

export default function registerActions(bot) {
  // Open Booking App

  bot.hears("🚀 Open Booking App", async (ctx) => {
    await ctx.reply(
      "🚀 Click below to open the booking system:",

      Markup.inlineKeyboard([
        [Markup.button.webApp("Open Booking App", process.env.WEB_APP_URL)],
      ]),
    );
  });

  // My Bookings

  bot.hears("📅 My Bookings", async (ctx) => {
    await ctx.reply(
      "📅 Open the app to view your bookings:",

      Markup.inlineKeyboard([
        [Markup.button.webApp("View My Bookings", process.env.WEB_APP_URL)],
      ]),
    );
  });

  // Help

  bot.hears("❓ Help", async (ctx) => {
    await ctx.reply(
      `
❓ Help

How to use:

1. Open Booking App
2. Select your service
3. Choose date and time
4. Confirm booking

Your booking updates will appear here.
`,
    );
  });

  // Contact

  bot.hears("📞 Contact", async (ctx) => {
    await ctx.reply(
      `
📞 Contact Support

Email:
keroabdurehman@gmail.com

Telegram:
@moti_kr
`,
    );
  });
}
