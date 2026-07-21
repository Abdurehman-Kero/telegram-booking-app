import { useEffect, useState } from "react";

import { getBookings } from "../services/bookingApi";

import { useUser } from "../context/UserContext";

import BookingCard from "../components/BookingCard";

function Bookings() {
  const { currentUser } = useUser();

  const [bookings, setBookings] = useState([]);

  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState("upcoming");

  useEffect(() => {
    if (currentUser) {
      loadBookings();
    }
  }, [currentUser]);

  async function loadBookings() {
    try {
      setLoading(true);

      const data = await getBookings(currentUser.id);

      setBookings(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const upcomingBookings = bookings.filter(
    (booking) => booking.status === "pending" || booking.status === "approved",
  );

  const historyBookings = bookings.filter(
    (booking) =>
      booking.status === "completed" || booking.status === "cancelled",
  );

  const displayedBookings =
    activeTab === "upcoming" ? upcomingBookings : historyBookings;

  if (loading) {
    return (
      <div className="container loading-container">
        <div className="loader"></div>

        <p>Loading bookings...</p>
      </div>
    );
  }

  return (
    <div className="container bookings-page">
      <div className="page-header">
        <h1>📅 My Bookings</h1>

        <p>Manage your service appointments.</p>
      </div>

      {/* Tabs */}

      <div className="booking-tabs">
        <button
          className={activeTab === "upcoming" ? "tab active" : "tab"}
          onClick={() => setActiveTab("upcoming")}
        >
          Upcoming
        </button>

        <button
          className={activeTab === "history" ? "tab active" : "tab"}
          onClick={() => setActiveTab("history")}
        >
          History
        </button>
      </div>

      {displayedBookings.length === 0 ? (
        <div className="empty-state">
          <h2>📭</h2>

          <p>No bookings available.</p>
        </div>
      ) : (
        displayedBookings.map((booking) => (
          <BookingCard key={booking.id} booking={booking} />
        ))
      )}

      <button className="refresh-btn" onClick={loadBookings}>
        🔄 Refresh
      </button>
    </div>
  );
}

export default Bookings;
