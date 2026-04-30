import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const events = [
  "Tech Innovation Summit 2025",
  "Full-Stack Bootcamp",
  "Open Source Hackathon",
];

const RegistrationForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventName: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, phone, eventName } = formData;
    if (!name || !email || !phone || !eventName) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);
      await axios.post("/api/register", formData);
      navigate("/success", { state: { name, eventName } });
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="form-page">
        <div className="form-header">
          <h2 className="form-page-title">Event Registration</h2>
          <p className="form-page-sub">
            Fill in your details below to secure your spot at the event.
          </p>
        </div>

        <form className="reg-form" onSubmit={handleSubmit}>
          {error && <div className="error-banner">{error}</div>}

          <div className="form-group">
            <label htmlFor="name">Full Name <span className="req">*</span></label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Priya Sharma"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address <span className="req">*</span></label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. priya@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number <span className="req">*</span></label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. +91 98765 43210"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="eventName">Select Event <span className="req">*</span></label>
            <select
              id="eventName"
              name="eventName"
              value={formData.eventName}
              onChange={handleChange}
              required
            >
              <option value="">-- Choose an Event --</option>
              {events.map((ev) => (
                <option key={ev} value={ev}>
                  {ev}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-primary full-width btn-lg"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Registration →"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationForm;
