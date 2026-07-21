export function getTelegram() {
  return window.Telegram?.WebApp || null;
}

export function initializeTelegram() {
  const tg = getTelegram();

  if (!tg) {
    console.log("Running outside Telegram");

    return null;
  }

  tg.ready();

  // Expand Mini App

  tg.expand();

  // Enable closing confirmation

  tg.enableClosingConfirmation();

  console.log("Telegram Mini App initialized");

  return tg;
}

export function getTelegramUser() {
  const tg = getTelegram();

  if (!tg) {
    return null;
  }

  return tg.initDataUnsafe?.user || null;
}

export function getTheme() {
  const tg = getTelegram();

  if (!tg) {
    return {
      bg_color: "#ffffff",

      text_color: "#111111",

      button_color: "#0C9E1B",

      button_text_color: "#ffffff",
    };
  }

  return tg.themeParams;
}

export function showTelegramButton(text, callback) {
  const tg = getTelegram();

  if (!tg) return;

  tg.MainButton.setText(text);

  tg.MainButton.show();

  tg.MainButton.onClick(callback);
}

export function hideTelegramButton() {
  const tg = getTelegram();

  if (!tg) return;

  tg.MainButton.hide();
}
