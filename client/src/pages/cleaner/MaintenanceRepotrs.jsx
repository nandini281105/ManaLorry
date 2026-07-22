// C:\Users\Lenovo\ManaLorry\client\src\pages\cleaner\MaintenanceReports.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MaintenanceReports.css";

/**
 * MaintenanceReports component
 * Fetches maintenance reports from the backend and displays them.
 * Allows toggling the status of a report (Done / Pending).
 */
const MaintenanceReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch reports from API
  const fetchReports = async () => {
    try {
      const response = await axios.get("/api/maintenance");
      // Assuming API returns { data: [...], total: ..., page: ... }
      setReports(response.data.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load maintenance reports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === "Done" ? "Pending" : "Done";
    try {
      await axios.put(`/api/maintenance/${id}`, { status: newStatus });
      setReports((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
      );
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  if (loading) {
    return (
      <div className="maintenance-reports card shadow-sm p-3 mb-4">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="maintenance-reports card shadow-sm p-3 mb-4 text-danger">
        {error}
      </div>
    );
  }

  return (
    <div className="maintenance-reports card shadow-sm p-3 mb-4">
      <h5 className="card-title mb-3">Maintenance Reports</h5>
      {reports.length === 0 ? (
        <p className="text-muted">No maintenance reports available.</p>
      ) : (
        <ul className="list-group">
          {reports.map((r) => (
            <li
              key={r.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <span>{r.title}</span>
              <span className="badge bg-primary rounded-pill">{r.status}</span>
              <small className="text-muted ms-2">{r.date}</small>
              <button
                className="btn btn-sm btn-outline-secondary ms-3"
                onClick={() => toggleStatus(r.id, r.status)}
              >
                Toggle Status
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MaintenanceReports;


