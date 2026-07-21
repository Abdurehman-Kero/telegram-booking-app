import { NavLink } from "react-router-dom";

import { useUser } from "../context/UserContext";

function BottomNav() {
  const { currentUser } = useUser();

  return (
    <div className="bottom-nav">
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive ? "nav-item active" : "nav-item"
        }
      >
        <span className="nav-icon">🏠</span>

        <span className="nav-label">Home</span>
      </NavLink>

      <NavLink
        to="/services"
        className={({ isActive }) =>
          isActive ? "nav-item active" : "nav-item"
        }
      >
        <span className="nav-icon">🛎️</span>

        <span className="nav-label">Services</span>
      </NavLink>

      <NavLink
        to="/bookings"
        className={({ isActive }) =>
          isActive ? "nav-item active" : "nav-item"
        }
      >
        <span className="nav-icon">📅</span>

        <span className="nav-label">Bookings</span>
      </NavLink>

      <NavLink
        to="/profile"
        className={({ isActive }) =>
          isActive ? "nav-item active" : "nav-item"
        }
      >
        <span className="nav-icon">👤</span>

        <span className="nav-label">Profile</span>
      </NavLink>

      {currentUser?.role === "admin" && (
        <NavLink
          to="/admin"
          className={({ isActive }) =>
            isActive ? "nav-item admin active" : "nav-item admin"
          }
        >
          <span className="nav-icon">🛠️</span>

          <span className="nav-label">Admin</span>
        </NavLink>
      )}
    </div>
  );
}

export default BottomNav;
