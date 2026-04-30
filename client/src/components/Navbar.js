import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-dot">●</span> EventHub
        </Link>
        <div className="nav-links">
          <Link to="/" className={location.pathname === "/" ? "nav-link active" : "nav-link"}>
            Home
          </Link>
          <Link
            to="/register"
            className={location.pathname === "/register" ? "nav-link active" : "nav-link"}
          >
            Register
          </Link>
          <Link
            to="/registrations"
            className={location.pathname === "/registrations" ? "nav-link active" : "nav-link"}
          >
            All Registrations
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
