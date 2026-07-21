function AdminStats({ stats }) {
  return (
    <div className="admin-stats-grid">
      <div className="admin-stat-card">
        <div className="stat-icon users">👥</div>

        <div className="stat-content">
          <p>Total Users</p>

          <h2>{stats.totalUsers}</h2>
        </div>
      </div>

      <div className="admin-stat-card">
        <div className="stat-icon bookings">📅</div>

        <div className="stat-content">
          <p>Total Bookings</p>

          <h2>{stats.totalBookings}</h2>
        </div>
      </div>

      <div className="admin-stat-card">
        <div className="stat-icon pending">⏳</div>

        <div className="stat-content">
          <p>Pending</p>

          <h2>{stats.pendingBookings}</h2>
        </div>
      </div>

      <div className="admin-stat-card">
        <div className="stat-icon services">🛠️</div>

        <div className="stat-content">
          <p>Services</p>

          <h2>{stats.totalServices}</h2>
        </div>
      </div>
    </div>
  );
}

export default AdminStats;
