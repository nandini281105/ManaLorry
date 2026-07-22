/* eslint-disable */
import "./Dashboard.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import api from "../../services/api";

import {
  FaUsers,
  FaTruck,
  FaRoute,
  FaGasPump,
  FaClipboardList,
  FaChartBar,
} from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [driverCount, setDriverCount] = useState(0);
  const [lorryCount, setLorryCount] = useState(0);
  const [tripsCount, setTripsCount] = useState(0);

  const loadDashboardStats = async () => {
    try {
      // Load driver count
      const driverRes = await api.get("/drivers/count");
      setDriverCount(driverRes.data.total || 0);

      // Load lorry counts
      try {
        const lorryRes = await api.get("/lorries");
        setLorryCount(lorryRes.data.length || 0);
      } catch (err) {
        console.log("Error loading lorries count:", err.message);
        setLorryCount(8); // Fallback to initial seed length
      }

      // Load trips count
      try {
        const tripRes = await api.get("/trips");
        setTripsCount(tripRes.data.length || 0);
      } catch (err) {
        console.log("Error loading trips count:", err.message);
        setTripsCount(3);
      }
    } catch (err) {
      console.log("Stats loading error:", err);
    }
  };

  useEffect(() => {
    loadDashboardStats();
  }, []);

  return (
    <div className="dashboard-content-area">
      {/* Hero Banner */}
      <div className="hero mb-4">
        <div className="hero-left">
          <span className="hero-tag">
            {t("dashboard.hero_tag")}
          </span>
          <h1>
            {t("dashboard.hero_title")}
          </h1>
          <p>
            {t("dashboard.hero_desc")}
          </p>
          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => navigate("/admin/add-driver")}
            >
              {t("dashboard.add_driver_btn")}
            </button>
            <button
              className="secondary-btn"
              onClick={() => navigate("/admin/reports")}
            >
              {t("dashboard.view_reports_btn")}
            </button>
          </div>
        </div>
        <div className="hero-right d-none d-lg-block">
          <img
            src="https://pngimg.com/uploads/truck/truck_PNG16241.png"
            alt="Truck"
            className="truck-image"
          />
        </div>
      </div>

      {/* Statistics */}
      <div className="stats row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card dashboard-card">
            <div className="icon-circle blue">
              <FaUsers />
            </div>
            <div>
              <h5>{t("dashboard.stats.total_drivers")}</h5>
              <h2>{driverCount}</h2>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card dashboard-card">
            <div className="icon-circle yellow">
              <FaTruck />
            </div>
            <div>
              <h5>{t("dashboard.stats.total_lorries")}</h5>
              <h2>{lorryCount || 3}</h2>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card dashboard-card">
            <div className="icon-circle green">
              <FaRoute />
            </div>
            <div>
              <h5>{t("dashboard.stats.trips_today")}</h5>
              <h2>{tripsCount || 2}</h2>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <div className="card dashboard-card">
            <div className="icon-circle red">
              <FaGasPump />
            </div>
            <div>
              <h5>{t("dashboard.stats.fuel_expense")}</h5>
              <h2>₹24,500</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <h3 className="mb-3 font-weight-bold text-dark">{t("dashboard.quick_actions")}</h3>
      <div className="quick-actions row g-3 mb-4">
        <div className="col-6 col-md-4 col-lg-2">
          <div className="action-card text-center p-3 border rounded bg-white shadow-sm" onClick={() => navigate("/admin/add-driver")}>
            <FaUsers className="action-icon text-primary mb-2" style={{ fontSize: "2rem" }} />
            <h5 className="m-0" style={{ fontSize: "14px" }}>{t("dashboard.add_driver_btn")}</h5>
          </div>
        </div>

        <div className="col-6 col-md-4 col-lg-2">
          <div className="action-card text-center p-3 border rounded bg-white shadow-sm" onClick={() => navigate("/admin/add-lorry")}>
            <FaTruck className="action-icon text-warning mb-2" style={{ fontSize: "2rem" }} />
            <h5 className="m-0" style={{ fontSize: "14px" }}>{t("dashboard.add_lorry_btn")}</h5>
          </div>
        </div>

        <div className="col-6 col-md-4 col-lg-2">
          <div className="action-card text-center p-3 border rounded bg-white shadow-sm" onClick={() => navigate("/admin/add-trip")}>
            <FaRoute className="action-icon text-success mb-2" style={{ fontSize: "2rem" }} />
            <h5 className="m-0" style={{ fontSize: "14px" }}>{t("dashboard.create_trip_btn")}</h5>
          </div>
        </div>

        <div className="col-6 col-md-4 col-lg-2">
          <div className="action-card text-center p-3 border rounded bg-white shadow-sm" onClick={() => navigate("/admin/fuel")}>
            <FaGasPump className="action-icon text-danger mb-2" style={{ fontSize: "2rem" }} />
            <h5 className="m-0" style={{ fontSize: "14px" }}>{t("dashboard.fuel_entry_btn")}</h5>
          </div>
        </div>

        <div className="col-6 col-md-4 col-lg-2">
          <div className="action-card text-center p-3 border rounded bg-white shadow-sm" onClick={() => navigate("/admin/deliveries")}>
            <FaClipboardList className="action-icon text-info mb-2" style={{ fontSize: "2rem" }} />
            <h5 className="m-0" style={{ fontSize: "14px" }}>{t("dashboard.deliveries_btn")}</h5>
          </div>
        </div>

        <div className="col-6 col-md-4 col-lg-2">
          <div className="action-card text-center p-3 border rounded bg-white shadow-sm" onClick={() => navigate("/admin/reports")}>
            <FaChartBar className="action-icon text-purple mb-2" style={{ fontSize: "2rem" }} />
            <h5 className="m-0" style={{ fontSize: "14px" }}>{t("menu.reports")}</h5>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bottom row g-4">
        {/* Recent Trips */}
        <div className="col-12 col-lg-8">
          <div className="table-box card p-4 shadow-sm bg-white border-0">
            <div className="section-header d-flex justify-content-between align-items-center mb-3">
              <h4 className="m-0 font-weight-bold text-dark">{t("dashboard.recent_trips")}</h4>
              <button className="btn btn-outline-primary btn-sm rounded-pill" onClick={() => navigate("/admin/trips")}>
                {t("dashboard.view_all")}
              </button>
            </div>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light text-secondary">
                  <tr>
                    <th>{t("dashboard.trip_id")}</th>
                    <th>{t("dashboard.driver")}</th>
                    <th>{t("dashboard.route")}</th>
                    <th>{t("dashboard.status")}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>TR001</td>
                    <td>Sathish Kumar</td>
                    <td>Hyderabad → Chennai</td>
                    <td>
                      <span className="badge bg-success-subtle text-success rounded-pill">Completed</span>
                    </td>
                  </tr>
                  <tr>
                    <td>TR002</td>
                    <td>Ramesh Rao</td>
                    <td>Bangalore → Kadapa</td>
                    <td>
                      <span className="badge bg-primary-subtle text-primary rounded-pill">Running</span>
                    </td>
                  </tr>
                  <tr>
                    <td>TR003</td>
                    <td>Mahesh Kumar</td>
                    <td>Vizag → Vijayawada</td>
                    <td>
                      <span className="badge bg-warning-subtle text-warning rounded-pill">Pending</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side Panels */}
        <div className="col-12 col-lg-4">
          <div className="d-flex flex-column gap-4">
            {/* Fleet Summary */}
            <div className="fleet-card card p-4 shadow-sm bg-white border-0">
              <h4 className="mb-3 font-weight-bold text-dark">{t("dashboard.fleet_summary")}</h4>
              <div className="fleet-item d-flex justify-content-between border-bottom py-2">
                <span>🚚 {t("dashboard.available")}</span>
                <strong className="text-success">{lorryCount ? lorryCount - 1 : 2}</strong>
              </div>
              <div className="fleet-item d-flex justify-content-between border-bottom py-2">
                <span>🛣 {t("dashboard.running")}</span>
                <strong className="text-primary">1</strong>
              </div>
              <div className="fleet-item d-flex justify-content-between py-2">
                <span>🔧 {t("dashboard.maintenance")}</span>
                <strong className="text-danger">1</strong>
              </div>
            </div>

            {/* Today's Activity */}
            <div className="activity card p-4 shadow-sm bg-white border-0">
              <h4 className="mb-3 font-weight-bold text-dark">{t("dashboard.todays_activity")}</h4>
              <ul className="list-unstyled d-flex flex-column gap-2 m-0 text-secondary" style={{ fontSize: "14px" }}>
                <li className="d-flex align-items-center gap-2">
                  <i className="bi bi-check-circle-fill text-success"></i> New Driver Added
                </li>
                <li className="d-flex align-items-center gap-2">
                  <i className="bi bi-play-circle-fill text-primary"></i> Hyderabad → Chennai Trip Started
                </li>
                <li className="d-flex align-items-center gap-2">
                  <i className="bi bi-droplet-fill text-danger"></i> Fuel Expenses Updated for AP16TJ1234
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;