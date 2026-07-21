import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import pool from "./src/database/db.js";

import dashboardRoutes from "./src/routes/dashboardRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import serviceRoutes from "./src/routes/serviceRoutes.js";
import bookingRoutes from "./src/routes/bookingRoutes.js";
import adminRoutes from "./src/routes/adminRoutes.js";

// Start Telegram Bot
import "./bot/index.js";

// Load environment variables
dotenv.config();

// Create Express app
const app = express();

// ===========================
// Middlewares
// ===========================

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "user-id"],
  }),
);

app.use(express.json());

// ===========================
// Database Connection Test
// ===========================

async function testDatabase() {
  try {
    const connection = await pool.getConnection();

    console.log("✅ MySQL Connected Successfully");

    connection.release();
  } catch (error) {
    console.error("❌ Database Connection Failed");

    console.error(error.message);
  }
}

testDatabase();

// ===========================
// Routes
// ===========================

app.get("/", (req, res) => {
  res.send("🚀 Telegram Booking Backend + Bot is Running...");
});

app.use("/api/users", userRoutes);

app.use("/api/services", serviceRoutes);

app.use("/api/bookings", bookingRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/dashboard", dashboardRoutes);

// ===========================
// Start Server
// ===========================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
