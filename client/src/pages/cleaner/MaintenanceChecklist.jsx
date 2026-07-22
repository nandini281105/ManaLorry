import React, { useState } from "react";
import { FaTools, FaExclamationTriangle } from "react-icons/fa";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import "./MaintenanceChecklist.css";

const components = [
  "Engine",
  "Tyres",
  "Battery",
  "Oil",
  "Brake",
  "Lights",
  "Horn",
  "Suspension",
  "Air Pressure",
  "Radiator",
];

const MaintenanceChecklist = () => {
  const [statusMap, setStatusMap] = useState(
    components.reduce((acc, cur) => ({ ...acc, [cur]: "good" }), {})
  );

  const handleChange = (comp, val) => {
    setStatusMap({ ...statusMap, [comp]: val });
  };

  const handleSubmit = () => alert("Maintenance report submitted");

  return (
    <div className="cleaner-maintenance d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-4">
        <Navbar title="Maintenance Checklist" />
        <h4 className="mb-4">Vehicle Inspection</h4>

        <div className="row g-3">
          {components.map((c) => (
            <div key={c} className="col-md-4">
              <div className="card p-3 h-100 shadow-sm">
                <h6 className="mb-2">{c}</h6>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name={`status-${c}`}
                    id={`${c}-good`}
                    checked={statusMap[c] === "good"}
                    onChange={() => handleChange(c, "good")}
                  />
                  <label className="form-check-label" htmlFor={`${c}-good`}>Good</label>
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name={`status-${c}`}
                    id={`${c}-warning`}
                    checked={statusMap[c] === "warning"}
                    onChange={() => handleChange(c, "warning")}
                  />
                  <label className="form-check-label" htmlFor={`${c}-warning`}>Warning</label>
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name={`status-${c}`}
                    id={`${c}-critical`}
                    checked={statusMap[c] === "critical"}
                    onChange={() => handleChange(c, "critical")}
                  />
                  <label className="form-check-label" htmlFor={`${c}-critical`}>Critical</label>
                </div>
                <button
                  className="btn btn-outline-danger btn-sm mt-2"
                  onClick={() => alert(`Issue reported for ${c}`)}
                >
                  <FaExclamationTriangle className="me-1" />
                  Report Issue
                </button>
              </div>
            </div>
          ))}
        </div>

        <button className="btn btn-primary mt-4" onClick={handleSubmit}>
          <FaTools className="me-2" />
          Submit Maintenance Report
        </button>
      </div>
    </div>
  );
};

export default MaintenanceChecklist;
