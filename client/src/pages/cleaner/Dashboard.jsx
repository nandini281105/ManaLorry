import React, { useState, useEffect } from "react";
import { 
  FaClipboardList, 
  FaTasks, 
  FaCar, 
  FaWrench, 
  FaBell, 
  FaUserCircle, 
  FaCog, 
  FaBroom, 
  FaTruck,
  FaRoute,
  FaArrowRight
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import InfoCard from "./InfoCard";
import ActionCard from "./ActionCard";
import Timeline from "./Timeline";
import "./Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [timeStr, setTimeStr] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeStr(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const nextTrip = {
    id: "TRP-1023",
    vehicle: "AP-16-TJ-1234",
    driver: "Ramesh Rao",
    source: "Bangalore",
    destination: "Hyderabad",
    status: "Pending",
    depart: "09:30 AM",
    arrive: "02:45 PM",
  };

  const quickActions = [
    { icon: <FaRoute />, title: "Assigned Trips", path: "/cleaner/assigned-trips" },
    { icon: <FaCar />, title: "Vehicle Cleaning", path: "/cleaner/vehicle-cleaning" },
    { icon: <FaTasks />, title: "Loading & Unloading", path: "/cleaner/loading-unloading" },
    { icon: <FaWrench />, title: "Maintenance", path: "/cleaner/maintenance" },
    { icon: <FaBell />, title: "Notifications", path: "/cleaner/notifications" },
    { icon: <FaUserCircle />, title: "Profile", path: "/cleaner/profile" },
    { icon: <FaCog />, title: "Settings", path: "/cleaner/settings" },
  ];

  const recentEvents = [
    { time: "08:15 AM", text: "Assigned Trip TRP-1023 (Bangalore → Hyderabad)" },
    { time: "09:00 AM", text: "Vehicle exterior & cabin cleaning started" },
    { time: "12:00 PM", text: "Cargo loading checklist completed for TRP-1023" },
  ];

  return (
    <div className="cleaner-dashboard d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-4 overflow-y-auto" style={{ maxHeight: "100vh" }}>
        <Navbar title="Cleaner Dashboard" />

        {/* Hero Banner */}
        <section className="hero-section mb-4 p-4 rounded-4 shadow-sm border border-secondary border-opacity-25 bg-white">
          <div className="row align-items-center">
            <div className="col-auto text-center pe-md-4">
              <div 
                className="cleaner-avatar-box d-flex align-items-center justify-content-center rounded-circle mx-auto mb-3 mb-md-0" 
                style={{ 
                  width: "90px", 
                  height: "90px", 
                  background: "#0284c7", 
                  color: "#ffffff",
                  boxShadow: "0 4px 14px rgba(2, 132, 199, 0.3)",
                  border: "3px solid #0284c7"
                }}
              >
                <FaBroom size={42} style={{ color: "#ffffff" }} />
              </div>
            </div>
            <div className="col">
              <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                <h3 className="m-0 text-black font-weight-bold" style={{ color: "#000000" }}>
                  {user?.full_name || "Anita Patel"}
                </h3>
                <span className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 rounded-pill px-3 py-1 fw-bold">
                  Cleaner Staff
                </span>
              </div>

              <div className="d-flex flex-wrap gap-x-4 gap-y-2 text-black" style={{ fontSize: "14px", color: "#000000" }}>
                <span style={{ color: "#000000" }}>Employee ID: <strong style={{ color: "#000000" }}>CL-0045</strong></span>
                <span className="text-secondary">•</span>
                <span style={{ color: "#000000" }}>Assigned Driver: <strong style={{ color: "#000000" }}>{nextTrip.driver}</strong></span>
                <span className="text-secondary">•</span>
                <span style={{ color: "#000000" }}>Vehicle: <strong style={{ color: "#000000" }}>{nextTrip.vehicle}</strong></span>
              </div>

              <div className="mt-2 small d-flex align-items-center gap-2">
                <span className="badge bg-light text-black border border-secondary border-opacity-25" style={{ color: "#000000" }}>
                  📅 {new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
                <span className="badge bg-light text-black border border-secondary border-opacity-25" style={{ color: "#000000" }}>
                  ⏰ {timeStr}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Summary Stats Grid */}
        <h5 className="mb-3 text-black font-weight-bold d-flex align-items-center gap-2" style={{ color: "#000000" }}>
          <span>📊</span> Summary Overview
        </h5>
        <div className="row g-3 mb-4">
          <div className="col-12 col-sm-6 col-md-4 col-xl-2">
            <InfoCard
              icon={<FaClipboardList />}
              title="Today's Trips"
              value="3"
              color="#0284c7"
            />
          </div>
          <div className="col-12 col-sm-6 col-md-4 col-xl-2">
            <InfoCard
              icon={<FaCar />}
              title="Completed Trips"
              value="15"
              color="#16a34a"
            />
          </div>
          <div className="col-12 col-sm-6 col-md-4 col-xl-2">
            <InfoCard
              icon={<FaTasks />}
              title="Pending Tasks"
              value="5"
              color="#d97706"
            />
          </div>
          <div className="col-12 col-sm-6 col-md-4 col-xl-2">
            <InfoCard
              icon={<FaCar />}
              title="Vehicle Cleaning"
              value="2"
              color="#9333ea"
            />
          </div>
          <div className="col-12 col-sm-6 col-md-4 col-xl-2">
            <InfoCard
              icon={<FaWrench />}
              title="Maintenance"
              value="1"
              color="#dc2626"
            />
          </div>
          <div className="col-12 col-sm-6 col-md-4 col-xl-2">
            <InfoCard
              icon={<FaBell />}
              title="Notifications"
              value="4"
              color="#0891b2"
            />
          </div>
        </div>

        {/* Assigned Trip Card */}
        <section className="assigned-trip-card card mb-4 shadow-sm p-4 rounded-4 border border-secondary border-opacity-25 bg-white">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="card-title m-0 font-weight-bold text-black d-flex align-items-center gap-2" style={{ color: "#000000" }}>
              <FaTruck style={{ color: "#0284c7" }} /> Current Assigned Trip
            </h5>
            <span className="badge bg-warning text-dark border border-warning rounded-pill px-3 py-1">
              {nextTrip.status}
            </span>
          </div>

          <div className="row g-3 align-items-center mb-3 text-black" style={{ color: "#000000" }}>
            <div className="col-12 col-md-4">
              <div className="p-3 rounded-3 bg-light border border-secondary border-opacity-25">
                <span className="d-block text-black small text-uppercase font-weight-bold" style={{ color: "#000000" }}>Route</span>
                <strong className="text-black fs-6" style={{ color: "#000000" }}>{nextTrip.source} <FaArrowRight size={12} className="mx-1" style={{ color: "#000000" }} /> {nextTrip.destination}</strong>
              </div>
            </div>
            <div className="col-6 col-md-2">
              <span className="d-block text-black small text-uppercase font-weight-bold" style={{ color: "#000000" }}>Trip ID</span>
              <strong className="text-black" style={{ color: "#000000" }}>{nextTrip.id}</strong>
            </div>
            <div className="col-6 col-md-2">
              <span className="d-block text-black small text-uppercase font-weight-bold" style={{ color: "#000000" }}>Vehicle</span>
              <strong className="text-black" style={{ color: "#000000" }}>{nextTrip.vehicle}</strong>
            </div>
            <div className="col-6 col-md-2">
              <span className="d-block text-black small text-uppercase font-weight-bold" style={{ color: "#000000" }}>Driver</span>
              <strong className="text-black" style={{ color: "#000000" }}>{nextTrip.driver}</strong>
            </div>
            <div className="col-6 col-md-2">
              <span className="d-block text-black small text-uppercase font-weight-bold" style={{ color: "#000000" }}>Schedule</span>
              <span className="text-black small d-block" style={{ color: "#000000" }}>{nextTrip.depart} - {nextTrip.arrive}</span>
            </div>
          </div>

          <div className="d-flex flex-wrap gap-2 pt-2 border-top border-secondary border-opacity-25">
            <button 
              className="btn btn-outline-primary btn-sm px-4" 
              onClick={() => navigate("/cleaner/assigned-trips")}
            >
              View Details
            </button>
            <button 
              className="btn btn-primary btn-sm px-4"
              onClick={() => navigate("/cleaner/vehicle-cleaning")}
            >
              Start Task
            </button>
          </div>
        </section>

        {/* Quick Actions Grid */}
        <h5 className="mb-3 text-black font-weight-bold d-flex align-items-center gap-2" style={{ color: "#000000" }}>
          <span>⚡</span> Quick Actions
        </h5>
        <section className="quick-actions row g-3 mb-4">
          {quickActions.map((a, i) => (
            <div key={i} className="col-6 col-sm-4 col-md-3 col-xl-3">
              <ActionCard
                icon={a.icon}
                title={a.title}
                onClick={() => navigate(a.path)}
              />
            </div>
          ))}
        </section>

        {/* Recent Activity */}
        <section className="recent-activity card p-4 shadow-sm rounded-4 border border-secondary border-opacity-25 bg-white">
          <h5 className="card-title mb-3 font-weight-bold text-black" style={{ color: "#000000" }}>Recent Activity</h5>
          <Timeline events={recentEvents} />
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
