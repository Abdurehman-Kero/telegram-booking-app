import { useUser } from "../context/UserContext";

import { useEffect, useState } from "react";

import { getServices } from "../services/serviceApi";

import ServiceCard from "../components/ServiceCard";

import BookingForm from "../components/BookingForm";

function Services() {
  const [services, setServices] = useState([]);

  const [filteredServices, setFilteredServices] = useState([]);

  const [selectedService, setSelectedService] = useState(null);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const { currentUser } = useUser();

  useEffect(() => {
    loadServices();
  }, []);

  async function loadServices() {
    try {
      const data = await getServices();

      setServices(data);

      setFilteredServices(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  function handleSearch(value) {
    setSearch(value);

    const result = services.filter((service) =>
      service.name.toLowerCase().includes(value.toLowerCase()),
    );

    setFilteredServices(result);
  }

  if (loading) {
    return (
      <div className="container loading-container">
        <div className="loader"></div>

        <p>Loading services...</p>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="container">
        <p>Loading user...</p>
      </div>
    );
  }

  return (
    <div className="container services-page">
      {/* Header */}

      <div className="page-header">
        <h1>🛎 Services</h1>

        <p>Choose a service and book instantly.</p>
      </div>

      {/* Search */}

      <input
        type="text"
        placeholder="Search services..."
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        className="search-input"
      />

      {selectedService ? (
        <BookingForm
          service={selectedService}
          userId={currentUser.id}
          onBooked={() => {
            setSelectedService(null);
          }}
          onCancel={() => {
            setSelectedService(null);
          }}
        />
      ) : (
        <>
          <h3 className="service-count">
            {filteredServices.length} Available Services
          </h3>

          {filteredServices.length === 0 ? (
            <div className="empty-state">
              <h2>😔</h2>

              <p>No services found.</p>
            </div>
          ) : (
            filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onBook={setSelectedService}
              />
            ))
          )}
        </>
      )}
    </div>
  );
}

export default Services;
