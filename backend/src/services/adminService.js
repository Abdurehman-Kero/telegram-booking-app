import { getAllBookings, updateBookingStatus } from "../models/adminModel.js";

export async function fetchAllBookings() {
  return await getAllBookings();
}

export async function changeBookingStatus(id, status) {
  const allowed = ["approved", "rejected", "completed", "cancelled"];

  if (!allowed.includes(status)) {
    throw new Error("Invalid booking status");
  }

  await updateBookingStatus(id, status);

  return {
    message: "Booking status updated",
  };
}
