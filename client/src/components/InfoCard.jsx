import React from "react";
import "./InfoCard.css";

const InfoCard = ({ icon, title, value, color }) => (
  <div className="info-card card p-3 shadow-sm" style={{ borderLeft: `4px solid ${color}` }}>
    <div className="d-flex align-items-center">
      <div className="icon-wrapper me-3" style={{ color }}>
        {icon}
      </div>
      <div>
        <h6 className="mb-1">{title}</h6>
        <h4 className="mb-0">{value}</h4>
      </div>
    </div>
  </div>
);

export default InfoCard;
