import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  FaTachometerAlt,
  FaRoute,
  FaCar,
  FaBoxOpen,
  FaWrench,
  FaBell,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaBroom,
} from "react-icons/fa";
import "./Sidebar.css";

const navLinks = [
  { to: "/cleaner/dashboard", icon: <FaTachometerAlt />, label: "Dashboard" },
  { to: "/cleaner/assigned-trips", icon: <FaRoute />, label: "Assigned Trips" },
  { to: "/cleaner/vehicle-cleaning", icon: <FaCar />, label: "Vehicle Cleaning" },
  { to: "/cleaner/loading-unloading", icon: <FaBoxOpen />, label: "Loading & Unloading" },
  { to: "/cleaner/maintenance", icon: <FaWrench />, label: "Maintenance" },
  { to: "/cleaner/notifications", icon: <FaBell />, label: "Notifications" },
  { to: "/cleaner/profile", icon: <FaUser />, label: "Profile" },
  { to: "/cleaner/settings", icon: <FaCog />, label: "Settings" },
];

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const isActive = (path) =>
    location.pathname === path || location.pathname.startsWith(path + "/");

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate("/login");
  };

  // Get initials for avatar
  const initials = user?.full_name
    ? user.full_name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "CL";

  return (
    <aside className="cleaner-sidebar">
      {/* Brand */}
      <div className="cleaner-sidebar__brand">
        <FaBroom className="cleaner-sidebar__brand-icon" />
        <div>
          <span className="cleaner-sidebar__brand-title">MANA LORRY</span>
          <span className="cleaner-sidebar__brand-sub">Cleaner Portal</span>
        </div>
      </div>

      {/* User Info */}
      <div className="cleaner-sidebar__user">
        <div className="cleaner-sidebar__avatar">{initials}</div>
        <div className="cleaner-sidebar__user-info">
          <span className="cleaner-sidebar__user-name">
            {user?.full_name || "Cleaner"}
          </span>
          <span className="cleaner-sidebar__user-role">Cleaner</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="cleaner-sidebar__nav">
        <p className="cleaner-sidebar__section-label">NAVIGATION</p>
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`cleaner-sidebar__link${
              isActive(link.to) ? " cleaner-sidebar__link--active" : ""
            }`}
          >
            <span className="cleaner-sidebar__link-icon">{link.icon}</span>
            <span className="cleaner-sidebar__link-label">{link.label}</span>
          </Link>
        ))}
      </nav>

      {/* Footer / Logout */}
      <div className="cleaner-sidebar__footer">
        <button className="cleaner-sidebar__logout" onClick={handleLogout}>
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
