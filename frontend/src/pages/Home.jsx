import { Link } from "react-router-dom";
import { useUser } from "../context/UserContext";
import "../styles/home.css";

function Home() {
  const { currentUser } = useUser();

  return (
    <div className="home-container">
      <div className="welcome-section">
        <h1>Hello, {currentUser?.first_name || "User"} 👋</h1>

        <p>Welcome back! Book your favorite services quickly.</p>
      </div>

      <div className="overview-grid">
        <div className="overview-card">
          <div className="overview-icon">🟢</div>

          <div>
            <h3>Overview</h3>

            <p>Manage your bookings easily</p>
          </div>
        </div>

        <Link to="/bookings" className="overview-card">
          <div className="overview-icon">📅</div>

          <div>
            <h3>Bookings</h3>

            <p>View your appointments</p>
          </div>
        </Link>

        <Link to="/services" className="overview-card">
          <div className="overview-icon">🛠️</div>

          <div>
            <h3>Services</h3>

            <p>Explore available services</p>
          </div>
        </Link>
      </div>

      <h2 className="section-title">Quick Actions</h2>

      <Link to="/services" className="quick-card">
        <div className="quick-icon">🛎️</div>

        <div>
          <h3>Book a Service</h3>

          <p>Find and schedule your service</p>
        </div>
      </Link>

      <Link to="/bookings" className="quick-card">
        <div className="quick-icon">📅</div>

        <div>
          <h3>My Bookings</h3>

          <p>Check your upcoming appointments</p>
        </div>
      </Link>
    </div>
  );
}

export default Home;
