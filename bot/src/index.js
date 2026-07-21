import bot from "./bot.js";

import { Telegraf, Markup } from "telegraf";
bot.start(async (ctx) => {
  await ctx.replyWithMarkdown(
    `👋 *Welcome to Booking Assistant*

Hello *${ctx.from.first_name}*!

Book your appointments quickly and easily.

✨ What you can do:

• 🛎 Book services
• 📅 Manage bookings
• 🔔 Receive booking updates
• ⚡ Fast & Simple

Choose one of the options below.`,

    {
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "🚀 Open Booking App",
              web_app: {
                url: process.env.WEB_APP_URL,
              },
            },
          ],

          [
            {
              text: "📅 My Bookings",
              callback_data: "bookings",
            },
          ],

          [
            {
              text: "❓ Help",
              callback_data: "help",
            },

            {
              text: "📞 Contact",
              callback_data: "contact",
            },
          ],
        ],
      },
    },
  );
});
bot.action("help", async (ctx) => {
  await ctx.answerCbQuery();

  await ctx.reply(
    `❓ How to use Service Booking System

1️⃣ Open the Booking App
2️⃣ Select your preferred service
3️⃣ Choose date and time
4️⃣ Confirm your booking
5️⃣ Wait for approval

You will receive updates directly here.`,
  );
});
bot.action("contact", async (ctx) => {
  await ctx.answerCbQuery();

  await ctx.reply(
    `📞 Contact Support

Need help?

You can contact our support team:

📧 keroabdurehman@gmail.com

or

💬 @moti_kr`,
  );
});
bot.action("bookings", async (ctx) => {
  await ctx.answerCbQuery();

  await ctx.reply(
    "📅 Open the Booking App to view your bookings.",
    Markup.inlineKeyboard([
      [Markup.button.webApp("📅 My Bookings", process.env.WEB_APP_URL)],
    ]),
  );
});
bot.on("text", async (ctx) => {
  await ctx.reply(
    `I didn't understand that command.

Please use the menu below.`,
    Markup.inlineKeyboard([
      [Markup.button.webApp("🚀 Open Booking App", process.env.WEB_APP_URL)],
    ]),
  );
});
bot.launch();

console.log("Bot is running...");
