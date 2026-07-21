import { useNavigate } from "react-router-dom";

import { useUser } from "../context/UserContext";

import { getTelegramUser } from "../utils/telegram";

function Profile() {
  const { currentUser } = useUser();

  const navigate = useNavigate();

  const telegramUser = getTelegramUser();

  if (!currentUser) {
    return (
      <div className="container">
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="container profile-page">
      <div className="profile-card">
        <div className="profile-avatar">
          {telegramUser?.first_name?.charAt(0) || "👤"}
        </div>

        <h1>{currentUser.first_name || "User"}</h1>

        <p className="username">
          {currentUser.username ? `@${currentUser.username}` : "Telegram User"}
        </p>

        <span
          className={
            currentUser.role === "admin" ? "role-badge admin" : "role-badge"
          }
        >
          {currentUser.role === "admin" ? "🛠 Admin" : "👤 Customer"}
        </span>
      </div>

      <div className="profile-info-card">
        <h3>Account Information</h3>

        <div className="profile-row">
          <span>Telegram ID</span>

          <strong>{currentUser.telegram_id}</strong>
        </div>

        <div className="profile-row">
          <span>Account Type</span>

          <strong>{currentUser.role}</strong>
        </div>
      </div>

      <div className="profile-action" onClick={() => navigate("/bookings")}>
        <span>📅</span>

        <div>
          <h3>My Bookings</h3>

          <p>View your appointments</p>
        </div>
      </div>
    </div>
  );
}

export default Profile;
