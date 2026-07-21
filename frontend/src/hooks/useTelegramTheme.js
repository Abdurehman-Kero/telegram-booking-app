import { useEffect } from "react";

import { getTelegram } from "../utils/telegram";

export function useTelegramTheme() {
  useEffect(() => {
    const tg = getTelegram();

    if (!tg) return;

    const theme = tg.themeParams;

    document.documentElement.style.setProperty(
      "--telegram-bg",
      theme.bg_color || "#ffffff",
    );

    document.documentElement.style.setProperty(
      "--telegram-card",
      theme.secondary_bg_color || "#ffffff",
    );

    document.documentElement.style.setProperty(
      "--telegram-text",
      theme.text_color || "#111111",
    );
  }, []);
}
