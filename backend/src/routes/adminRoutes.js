import express from "express";

import { getBookings, updateStatus } from "../controllers/adminController.js";

import { verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(verifyAdmin);

router.get("/bookings", getBookings);

router.put("/bookings/:id", updateStatus);

export default router;
