import { Link } from "react-router-dom";

import { useEffect, useState } from "react";

import api from "../services/api";

import AdminStats from "../components/AdminStats";

import { useUser } from "../context/UserContext";

import "../styles/admin.css";

function Admin() {
  const { currentUser } = useUser();

  const [bookings, setBookings] = useState([]);

  const [stats, setStats] = useState({
    totalUsers: 0,

    totalBookings: 0,

    pendingBookings: 0,

    totalServices: 0,
  });

  useEffect(() => {
    if (!currentUser) return;

    loadBookings();

    loadStats();
  }, [currentUser]);

  async function loadBookings() {
    try {
      const response = await api.get("/admin/bookings", {
        headers: {
          "user-id": currentUser.id,
        },
      });

      setBookings(response.data);
    } catch (error) {
      console.error(error.response?.data || error);
    }
  }

  async function loadStats() {
    try {
      const response = await api.get("/dashboard/stats", {
        headers: {
          "user-id": currentUser.id,
        },
      });

      setStats(response.data);
    } catch (error) {
      console.error(error.response?.data || error);
    }
  }

  async function updateStatus(id, status) {
    try {
      await api.put(
        `/admin/bookings/${id}`,

        {
          status,
        },

        {
          headers: {
            "user-id": currentUser.id,
          },
        },
      );

      loadBookings();
    } catch (error) {
      console.error(error.response?.data || error);
    }
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <div>
          <h1 className="admin-title">🛠️ Admin Dashboard</h1>

          <p>Manage your services and bookings</p>
        </div>
      </div>

      {/* Statistics */}

      <AdminStats stats={stats} />

      {/* Management */}

      <div className="admin-management-card">
        <h2>Management</h2>

        <Link to="/admin/services">
          <button className="manage-btn">⚙️ Manage Services</button>
        </Link>
      </div>

      {/* Booking Requests */}

      <h2 className="admin-section-title">Booking Requests</h2>

      {bookings.length === 0 ? (
        <div className="admin-empty">
          📭
          <p>No booking requests found</p>
        </div>
      ) : (
        bookings.map((booking) => (
          <div className="admin-card" key={booking.id}>
            <div className="admin-card-header">
              <h3>{booking.service_name}</h3>

              <span className={`status ${booking.status}`}>
                {booking.status}
              </span>
            </div>

            <div className="booking-info">
              <p>
                👤 User:
                <strong> {booking.first_name}</strong>
              </p>

              <p>📅 {booking.booking_date}</p>

              <p>⏰ {booking.booking_time}</p>
            </div>

            {booking.status === "pending" && (
              <div className="admin-buttons">
                <button
                  className="approve-btn"
                  onClick={() => updateStatus(booking.id, "approved")}
                >
                  ✅ Approve
                </button>

                <button
                  className="reject-btn"
                  onClick={() => updateStatus(booking.id, "cancelled")}
                >
                  ❌ Reject
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default Admin;
