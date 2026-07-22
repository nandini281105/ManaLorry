import React from "react";
import "./ActionCard.css";

const ActionCard = ({ icon, title, onClick }) => (
  <div 
    className="action-card card p-3 text-center shadow-sm hover-grow h-100 d-flex flex-column align-items-center justify-content-center bg-white border border-secondary border-opacity-25" 
    onClick={onClick}
    style={{ cursor: "pointer", minHeight: "110px" }}
  >
    <div className="action-icon mb-2" style={{ fontSize: "1.75rem", color: "#0284c7" }}>
      {icon}
    </div>
    <h6 className="action-title m-0 text-black font-weight-bold" style={{ fontSize: "13px", lineHeight: "1.3", color: "#000000" }}>
      {title}
    </h6>
  </div>
);

export default ActionCard;
