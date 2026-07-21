function BookingCard({ booking }) {
  const statusClass = booking.status.toLowerCase();

  return (
    <div className="booking-card">
      <div className="booking-header">
        <div>
          <h3>{booking.service_name}</h3>

          <span className={`status-badge ${statusClass}`}>
            {booking.status}
          </span>
        </div>
      </div>

      <div className="booking-divider"></div>

      <div className="booking-details">
        <div className="booking-row">
          <span>📅 Date</span>
          <strong>{booking.booking_date}</strong>
        </div>

        <div className="booking-row">
          <span>⏰ Time</span>
          <strong>{booking.booking_time}</strong>
        </div>

        <div className="booking-row">
          <span>💰 Price</span>
          <strong>{booking.price} ETB</strong>
        </div>
      </div>
    </div>
  );
}

export default BookingCard;
