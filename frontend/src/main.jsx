import React from "react";

import ReactDOM from "react-dom/client";

import App from "./App";

import "./theme.css";

import { UserProvider } from "./context/UserContext";

import { initializeTelegram } from "./utils/telegram";

// Start Telegram Mini App

initializeTelegram();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <UserProvider>
      <App />
    </UserProvider>
  </React.StrictMode>,
);
