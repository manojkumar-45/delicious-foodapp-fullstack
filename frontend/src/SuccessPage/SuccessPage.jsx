import React from "react";
import "./SuccessPage.css";
import { Link } from "react-router-dom";

const SuccessPage = () => {
  return (
    <div className="success-page">
      <div className="success-card">
        <div className="checkmark">✓</div>
        <h1>Your Order Placed Successfully!</h1>
        <p>Thank you for ordering. Your delicious food is on the way 🍽️</p>

        <Link to="/" className="home-btn">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default SuccessPage;
