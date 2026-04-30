import React from "react";
import { useNavigate } from "react-router-dom";
import EventCard from "../components/EventCard";

const events = [
  {
    title: "Tech Innovation Summit 2025",
    date: "August 15, 2025",
    location: "Bangalore, India",
    description:
      "Join top engineers, product leaders, and innovators for a full-day conference on AI, cloud computing, and modern software architecture.",
    seats: 120,
    tag: "Conference",
  },
  {
    title: "Full-Stack Bootcamp",
    date: "September 3, 2025",
    location: "Online (Zoom)",
    description:
      "An intensive 2-day hands-on bootcamp covering React, Node.js, MongoDB, and deployment on AWS EC2. Perfect for beginners.",
    seats: 50,
    tag: "Workshop",
  },
  {
    title: "Open Source Hackathon",
    date: "October 10, 2025",
    location: "Pune, India",
    description:
      "Build open source tools in 24 hours. Prizes, mentors, and networking opportunities with industry professionals.",
    seats: 200,
    tag: "Hackathon",
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-inner">
          <span className="hero-badge">🎉 Events Open for Registration</span>
          <h1 className="hero-title">
            Discover & Register for <br />
            <span className="hero-accent">Exciting Events</span>
          </h1>
          <p className="hero-sub">
            From tech conferences to workshops and hackathons — find your next
            learning experience and register in seconds.
          </p>
          <div className="hero-actions">
            <button
              className="btn btn-primary btn-lg"
              onClick={() => navigate("/register")}
            >
              Register for an Event
            </button>
            <button
              className="btn btn-outline btn-lg"
              onClick={() => navigate("/registrations")}
            >
              View All Registrations
            </button>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat-pill">
            <strong>3</strong> Upcoming Events
          </div>
          <div className="stat-pill">
            <strong>370+</strong> Seats Available
          </div>
          <div className="stat-pill">
            <strong>Free</strong> Registration
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="events-section">
        <div className="section-header">
          <h2 className="section-title">Upcoming Events</h2>
          <p className="section-sub">Choose an event and secure your spot today.</p>
        </div>
        <div className="events-grid">
          {events.map((event, idx) => (
            <EventCard key={idx} {...event} />
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="how-it-works">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-grid">
          <div className="step">
            <div className="step-num">01</div>
            <h3>Browse Events</h3>
            <p>Explore our upcoming tech events, workshops, and hackathons.</p>
          </div>
          <div className="step">
            <div className="step-num">02</div>
            <h3>Fill the Form</h3>
            <p>Enter your name, email, phone, and select the event you want to join.</p>
          </div>
          <div className="step">
            <div className="step-num">03</div>
            <h3>Get Confirmed</h3>
            <p>Your registration is saved instantly to our cloud database.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
