import React from "react";
import "./ActionCard.css";

const ActionCard = ({ icon, title, onClick }) => (
  <div className="action-card card p-3 text-center shadow-sm hover-grow" onClick={onClick}>
    <div className="mb-2">{icon}</div>
    <h6 className="mb-0">{title}</h6>
  </div>
);

export default ActionCard;
