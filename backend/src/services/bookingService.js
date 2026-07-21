import {
  findUserById,
  findServiceById,
  createBooking,
  getBookingsByUser,
} from "../models/bookingModel.js";

export async function bookService(data) {
  const user = await findUserById(data.user_id);

  if (!user) {
    throw new Error("User not found");
  }

  const service = await findServiceById(data.service_id);

  if (!service) {
    throw new Error("Service not found");
  }

  const result = await createBooking(data);

  return {
    bookingId: result.insertId,
    status: "pending",
  };
}

export async function fetchBookings(userId) {
  return await getBookingsByUser(userId);
}
