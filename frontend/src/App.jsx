import { BrowserRouter, Routes, Route } from "react-router-dom";

import { useEffect } from "react";
import AdminServices from "./pages/AdminServices";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Bookings from "./pages/Bookings";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import BottomNav from "./components/BottomNav";
import { useTelegramTheme } from "./hooks/useTelegramTheme";
import { useTelegram } from "./hooks/useTelegram";
import { useUser } from "./context/UserContext";

import { registerTelegramUser } from "./services/userApi";

function App() {
  const { telegramUser } = useTelegram();
  useTelegramTheme();

  const { currentUser, setCurrentUser } = useUser();

  useEffect(() => {
    if (!telegramUser) return;

    async function registerUser() {
      try {
        const user = await registerTelegramUser(telegramUser);

        console.log("Registered User:", user);

        setCurrentUser(user);
      } catch (error) {
        console.error("User registration failed:", error);
      }
    }

    registerUser();
  }, [telegramUser]);

  if (!telegramUser) {
    return <h2>Opening Telegram...</h2>;
  }

  if (!currentUser) {
    return <h2>Registering User...</h2>;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/services" element={<Services />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/admin/services" element={<AdminServices />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>

      <BottomNav />
    </BrowserRouter>
  );
}

export default App;
