import React from "react";
import { useNavigate } from "react-router-dom";

const EventCard = ({ title, date, location, description, seats, tag }) => {
  const navigate = useNavigate();

  return (
    <div className="event-card">
      <div className="event-tag">{tag}</div>
      <h3 className="event-card-title">{title}</h3>
      <p className="event-card-desc">{description}</p>
      <div className="event-card-meta">
        <span>📅 {date}</span>
        <span>📍 {location}</span>
        <span>🎟 {seats} seats left</span>
      </div>
      <button
        className="btn btn-primary full-width"
        onClick={() => navigate("/register")}
      >
        Register Now →
      </button>
    </div>
  );
};

export default EventCard;
