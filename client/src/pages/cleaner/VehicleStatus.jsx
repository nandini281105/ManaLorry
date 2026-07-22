// client/src/pages/cleaner/VehicleStatus.jsx
import React from "react";
import "./VehicleStatus.css";

/**
 * Displays the current cleaning / usage status of a vehicle.
 *
 * Props
 *   - vehicle   (string) – licence / identifier, e.g. "MH‑12‑AB‑1234"
 *   - status    (string) – "Cleaned", "In‑Use", "Pending", etc.
 *   - lastCheck (string) – human‑readable date‑time, e.g. "2026‑07‑20 14:32"
 */
const VehicleStatus = ({ vehicle, status, lastCheck }) => {
  // colour coding for quick visual cue
  const statusColor =
    status === "Cleaned"
      ? "#4caf50"
      : status === "In‑Use"
      ? "#ff9800"
      : "#f44336";

  return (
    <div className="vehicle-status card shadow-sm p-3 mb-4">
      <h5 className="card-title mb-3">Vehicle Status</h5>

      <div className="row">
        <div className="col-md-4"><strong>Vehicle:</strong> {vehicle}</div>
        <div className="col-md-4">
          <strong>Status:</strong>{" "}
          <span style={{ color: statusColor }}>{status}</span>
        </div>
        <div className="col-md-4"><strong>Last Check:</strong> {lastCheck}</div>
      </div>
    </div>
  );
};

export default VehicleStatus;
