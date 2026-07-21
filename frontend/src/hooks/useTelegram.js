import { useEffect, useState } from "react";

function getTelegramWebApp() {
  return window.Telegram?.WebApp;
}

export function useTelegram() {
  const [telegramUser, setTelegramUser] = useState(null);

  useEffect(() => {
    const tg = getTelegramWebApp();

    if (!tg) return;

    tg.ready();

    if (tg.initDataUnsafe?.user) {
      setTelegramUser(tg.initDataUnsafe.user);
    }
  }, []);

  return {
    telegramUser,
  };
}
