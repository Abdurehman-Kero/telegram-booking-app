import { useEffect, useState } from "react";

import api from "../services/api";

import { useUser } from "../context/UserContext";

function ServiceForm({ service, onSuccess, onCancel }) {
  const { currentUser } = useUser();

  const [formData, setFormData] = useState({
    name: "",

    description: "",

    price: "",

    duration_minutes: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (service) {
      setFormData({
        name: service.name,

        description: service.description,

        price: service.price,

        duration_minutes: service.duration_minutes,
      });
    }
  }, [service]);

  function handleChange(e) {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!formData.name || !formData.price || !formData.duration_minutes) {
      alert("Please fill all required fields");

      return;
    }

    try {
      setLoading(true);

      if (service) {
        await api.put(
          `/services/${service.id}`,

          formData,

          {
            headers: {
              "user-id": currentUser.id,
            },
          },
        );

        alert("Service updated successfully");
      } else {
        await api.post(
          "/services",

          formData,

          {
            headers: {
              "user-id": currentUser.id,
            },
          },
        );

        alert("Service created successfully");
      }

      onSuccess();
    } catch (error) {
      console.error(error.response?.data || error);

      alert("Operation failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="service-form-card">
      <h2>{service ? "✏️ Edit Service" : "➕ Add Service"}</h2>

      <form onSubmit={handleSubmit}>
        <label>Service Name</label>

        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Example: Phone Repair"
        />

        <label>Description</label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe service"
        />

        <label>Price (ETB)</label>

        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="500"
        />

        <label>Duration (minutes)</label>

        <input
          type="number"
          name="duration_minutes"
          value={formData.duration_minutes}
          onChange={handleChange}
          placeholder="60"
        />

        <div className="form-actions">
          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Service"}
          </button>

          <button type="button" className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default ServiceForm;
