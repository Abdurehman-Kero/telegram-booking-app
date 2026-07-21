function ServiceCard({ service, onBook }) {
  return (
    <div className="service-card">
      <div className="service-card-header">
        <div className="service-icon">🛠️</div>

        <div>
          <h2>{service.name}</h2>
          <p className="description">{service.description}</p>
        </div>
      </div>

      <div className="service-divider"></div>

      <div className="service-info">
        <div className="info-item">
          <span className="info-label">Price</span>
          <span className="info-value">💰 {service.price} ETB</span>
        </div>

        <div className="info-item">
          <span className="info-label">Duration</span>
          <span className="info-value">⏱ {service.duration_minutes} min</span>
        </div>
      </div>

      <button className="primary-btn" onClick={() => onBook(service)}>
        Book Now
      </button>
    </div>
  );
}

export default ServiceCard;
