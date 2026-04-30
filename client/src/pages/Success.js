import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Success = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { name, eventName } = location.state || {};

  return (
    <div className="page-container">
      <div className="success-box">
        <div className="success-icon">✅</div>
        <h2 className="success-title">Registration Successful!</h2>
        <p className="success-msg">
          {name ? (
            <>
              Thank you, <strong>{name}</strong>! You have successfully registered for{" "}
              <strong>{eventName}</strong>.
            </>
          ) : (
            "Your registration has been submitted successfully."
          )}
        </p>
        <p className="success-sub">
          A confirmation will be shared with you. We look forward to seeing you at the event!
        </p>
        <div className="success-actions">
          <button className="btn btn-primary" onClick={() => navigate("/register")}>
            Register for Another
          </button>
          <button className="btn btn-outline" onClick={() => navigate("/")}>
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Success;
