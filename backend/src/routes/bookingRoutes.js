import express from "express";

import {
  createBooking,
  getBookings,
  getAvailableTimes,
} from "../controllers/bookingController.js";

const router = express.Router();

router.post("/", createBooking);

router.get("/:userId", getBookings);
router.get("/available-times/:date", getAvailableTimes);
export default router;
