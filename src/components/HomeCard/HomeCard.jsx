import React from "react";
import { useNavigate } from "react-router-dom";
import "./HomeCard.css"; // CSS separado

function HomeCard({ title, description, route }) {
  const navigate = useNavigate();

  return (
    <div className="routine-card" onClick={() => navigate(route)}>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default HomeCard;