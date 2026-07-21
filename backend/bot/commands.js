import { Markup } from "telegraf";

export default function registerCommands(bot) {
  bot.start(async (ctx) => {
    const name = ctx.from.first_name || "there";

    // Bottom menu

    const keyboard = Markup.keyboard([
      ["🚀 Open Booking App", "📅 My Bookings"],

      ["❓ Help", "📞 Contact"],
    ])
      .resize()
      .persistent();

    await ctx.reply(
      `
👋 Welcome ${name}!

Welcome to *Service Booking System*.

Book your favorite services easily.

✨ Available Features:

🛎 Browse Services
📅 Book Appointments
🔔 Get Booking Updates
👤 Manage Your Profile


Choose an option below 👇
`,
      {
        parse_mode: "Markdown",
        ...keyboard,
      },
    );

    // Inline Mini App Button

    await ctx.reply(
      "🚀 Open our booking application:",
      Markup.inlineKeyboard([
        [Markup.button.webApp("Open Booking App", process.env.WEB_APP_URL)],
      ]),
    );
  });
}
