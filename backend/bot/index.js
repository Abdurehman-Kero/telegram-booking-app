import { Telegraf } from "telegraf";

import registerCommands from "./commands.js";
import registerActions from "./actions.js";

const bot = new Telegraf(process.env.BOT_TOKEN);

// Register commands

registerCommands(bot);

// Register buttons/actions

registerActions(bot);

// Handle unknown messages

bot.on("text", async (ctx) => {
  await ctx.reply("Please use the menu buttons below 👇");
});

// Start bot

bot.launch();

console.log("🤖 Telegram Bot Started Successfully");

// Stop gracefully

process.once("SIGINT", () => bot.stop("SIGINT"));

process.once("SIGTERM", () => bot.stop("SIGTERM"));
