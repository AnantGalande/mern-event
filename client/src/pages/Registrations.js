import React, { useState, useEffect } from "react";
import axios from "axios";

const Registrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRegistrations = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/registrations");
      setRegistrations(res.data);
      setError("");
    } catch (err) {
      setError("Failed to load registrations. Please check server connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="page-container">
      <div className="reg-list-header">
        <h2 className="section-title">All Registrations</h2>
        <p className="section-sub">
          Total: <strong>{registrations.length}</strong> registration(s) found
        </p>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {loading ? (
        <div className="message">Loading registrations...</div>
      ) : registrations.length === 0 ? (
        <div className="message empty">No registrations yet. Be the first to register!</div>
      ) : (
        <div className="table-wrapper">
          <table className="reg-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Event</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((reg, idx) => (
                <tr key={reg._id}>
                  <td>{idx + 1}</td>
                  <td>{reg.name}</td>
                  <td>{reg.email}</td>
                  <td>{reg.phone}</td>
                  <td>
                    <span className="event-pill">{reg.eventName}</span>
                  </td>
                  <td>{formatDate(reg.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Registrations;
