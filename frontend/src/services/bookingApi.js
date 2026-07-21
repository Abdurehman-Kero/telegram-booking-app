import api from "./api";

export async function createBooking(data) {
  const response = await api.post("/bookings", data);

  return response.data;
}

export async function getBookings(userId) {
  const response = await api.get(`/bookings/${userId}`);

  return response.data;
}
