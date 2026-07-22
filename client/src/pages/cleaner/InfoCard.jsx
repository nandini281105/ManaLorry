import React from "react";
import "./InfoCard.css";

const InfoCard = ({ icon, title, value, color }) => (
  <div className="info-card card p-3 shadow-sm bg-white border border-secondary border-opacity-25" style={{ borderLeft: `4px solid ${color}` }}>
    <div className="d-flex align-items-center gap-3">
      <div 
        className="icon-circle d-flex align-items-center justify-content-center rounded-circle flex-shrink-0" 
        style={{ 
          width: "48px", 
          height: "48px", 
          background: `${color}15`, 
          color: color, 
          border: `1px solid ${color}40`,
          fontSize: "1.3rem"
        }}
      >
        {icon}
      </div>
      <div className="overflow-hidden">
        <span 
          className="d-block text-truncate text-uppercase font-weight-bold mb-1" 
          style={{ fontSize: "11px", letterSpacing: "0.5px", color: "#000000" }}
        >
          {title}
        </span>
        <h3 className="m-0 font-weight-bold" style={{ color: "#000000", fontSize: "1.5rem" }}>
          {value}
        </h3>
      </div>
    </div>
  </div>
);

export default InfoCard;
