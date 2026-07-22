import React, { useState } from "react";
import { FaBoxOpen, FaCheckCircle } from "react-icons/fa";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Checklist from "./Checklist";
import UploadPlaceholder from "./UploadPlaceholder";
import "./LoadingUnloading.css";

const loadingItems = [
  "Cargo Loaded",
  "Cargo Secured",
  "Cargo Delivered",
];

const LoadingUnloading = () => {
  const [progress, setProgress] = useState(0);
  const handleSubmit = () => alert(`Status updated (${progress}% done)`);

  return (
    <div className="cleaner-loading-unloading d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-4">
        <Navbar title="Loading & Unloading" />
        <h4 className="mb-4">Trip Information</h4>

        <div className="card mb-4 p-3 shadow-sm">
          <div className="row">
            <div className="col-md-6"><strong>Trip ID:</strong> TRP-1023</div>
            <div className="col-md-6"><strong>Vehicle:</strong> MH-12-AB-1234</div>
            <div className="col-md-6"><strong>Goods:</strong> Electronics</div>
            <div className="col-md-6"><strong>Weight:</strong> 5 Tons</div>
            <div className="col-md-6"><strong>Loading Time:</strong> 09:45 AM</div>
            <div className="col-md-6"><strong>Unloading Time:</strong> 02:30 PM</div>
          </div>
        </div>

        <h5 className="mb-3">Loading / Unloading Checklist</h5>
        <Checklist items={loadingItems} onProgressChange={setProgress} />

        <div className="progress my-3" style={{ height: "1.5rem" }}>
          <div
            className="progress-bar bg-info"
            role="progressbar"
            style={{ width: `${progress}%` }}
          >
            {progress}%
          </div>
        </div>

        <UploadPlaceholder label="Upload proof documents/photos" />

        <button className="btn btn-success mt-3" onClick={handleSubmit}>
          <FaCheckCircle className="me-2" />
          Update Status
        </button>
      </div>
    </div>
  );
};

export default LoadingUnloading;
