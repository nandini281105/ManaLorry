import React, { useState } from "react";
import { FaCheckCircle, FaUpload } from "react-icons/fa";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Checklist from "./Checklist";
import UploadPlaceholder from "./UploadPlaceholder";
import "./VehicleCleaning.css";

const cleaningItems = [
  "Exterior Cleaning",
  "Interior Cleaning",
  "Windshield",
  "Tyres",
  "Lights",
  "Mirrors",
  "Cabin",
  "Cargo Area",
  "Fuel Tank Area",
];

const VehicleCleaning = () => {
  const [progress, setProgress] = useState(0);

  const handleSubmit = () => alert(`Cleaning submitted (${progress}% done)`);

  return (
    <div className="cleaner-vehicle-cleaning d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-4">
        <Navbar title="Vehicle Cleaning" />
        <h4 className="mb-4">Cleaning Checklist</h4>

        <Checklist items={cleaningItems} onProgressChange={setProgress} />

        {/* Progress Bar */}
        <div className="progress my-3" style={{ height: "1.5rem" }}>
          <div
            className="progress-bar bg-success"
            role="progressbar"
            style={{ width: `${progress}%` }}
            aria-valuenow={progress}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            {progress}%
          </div>
        </div>

        {/* Photo Upload */}
        <UploadPlaceholder label="Upload cleaning photos" />

        <button className="btn btn-primary mt-3" onClick={handleSubmit}>
          <FaCheckCircle className="me-2" />
          Submit Cleaning Report
        </button>
      </div>
    </div>
  );
};

export default VehicleCleaning;
