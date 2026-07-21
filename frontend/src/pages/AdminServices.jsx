import { useEffect, useState } from "react";

import api from "../services/api";

import ServiceForm from "../components/ServiceForm";

function AdminServices() {
  const [services, setServices] = useState([]);

  const [selectedService, setSelectedService] = useState(null);

  const [showForm, setShowForm] = useState(false);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  async function loadServices() {
    try {
      const response = await api.get("/services");

      setServices(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function deleteService(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?",
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/services/${id}`);

      alert("Service deleted successfully");

      loadServices();
    } catch (error) {
      console.error(error);

      alert("Failed to delete service");
    }
  }

  function handleEdit(service) {
    setSelectedService(service);

    setShowForm(true);
  }

  function handleCreate() {
    setSelectedService(null);

    setShowForm(true);
  }

  function handleSuccess() {
    setShowForm(false);

    setSelectedService(null);

    loadServices();
  }

  if (loading) {
    return (
      <div className="container">
        <h2>Loading services...</h2>
      </div>
    );
  }

  return (
    <div className="container admin-services">
      <div className="page-header">
        <h1>🛠 Manage Services</h1>

        <p>Create and manage your business services.</p>
      </div>

      <button className="primary-btn" onClick={handleCreate}>
        + Add Service
      </button>

      {showForm && (
        <ServiceForm
          service={selectedService}
          onSuccess={handleSuccess}
          onCancel={() => {
            setShowForm(false);

            setSelectedService(null);
          }}
        />
      )}

      <h2 className="section-title">Available Services</h2>

      {services.length === 0 ? (
        <div className="empty-state">
          <h2>📭</h2>

          <p>No services created yet.</p>
        </div>
      ) : (
        services.map((service) => (
          <div className="admin-service-card" key={service.id}>
            <div>
              <h3>{service.name}</h3>

              <p>{service.description}</p>

              <div className="service-info">
                <span>💰 {service.price} ETB</span>

                <span>⏱ {service.duration_minutes} min</span>
              </div>
            </div>

            <div className="admin-buttons">
              <button onClick={() => handleEdit(service)}>✏️ Edit</button>

              <button
                className="delete-btn"
                onClick={() => deleteService(service.id)}
              >
                🗑 Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminServices;
