import {
  fetchAllBookings,
  changeBookingStatus,
} from "../services/adminService.js";
import { getBookingDetails } from "../models/notificationModel.js";

import { sendMessage } from "../utils/telegram.js";
export async function getBookings(req, res) {
  try {
    const bookings = await fetchAllBookings();

    res.json(bookings);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

export async function updateStatus(req, res) {
  try {
    const { status } = req.body;

    await changeBookingStatus(req.params.id, status);

    const booking = await getBookingDetails(req.params.id);

    if (status === "approved") {
      await sendMessage(
        booking.telegram_id,

        `
✅ Booking Approved!

Service:
${booking.service_name}

Date:
${booking.booking_date}

Time:
${booking.booking_time}

Thank you for choosing us.
`,
      );
    }

    res.json({
      message: "Booking updated",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}
