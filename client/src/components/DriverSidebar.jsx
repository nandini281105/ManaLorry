/* eslint-disable */
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaTachometerAlt, FaListAlt, FaTruck, FaGasPump, FaMoneyBillWave, FaTools, FaBell, FaUser, FaCog, FaHistory, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import "./DriverSidebar.css";

const links = [
  { to: '/driver', icon: <FaTachometerAlt />, label: 'Dashboard', exact: true },
  { to: '/driver/my-trips', icon: <FaListAlt />, label: 'My Trips' },
  { to: '/driver/fuel-entry', icon: <FaGasPump />, label: 'Fuel Entry' },
  { to: '/driver/expenses', icon: <FaMoneyBillWave />, label: 'Expenses' },
  { to: '/driver/inspection', icon: <FaTools />, label: 'Inspection' },
  { to: '/driver/notifications', icon: <FaBell />, label: 'Notifications' },
  { to: '/driver/profile', icon: <FaUser />, label: 'Profile' },
  { to: '/driver/settings', icon: <FaCog />, label: 'Settings' },
  { to: '/driver/history', icon: <FaHistory />, label: 'Trip History' },
];

const DriverSidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate("/login");
  };

  return (
    <nav className="driver-sidebar">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
        >
          <span className="icon">{link.icon}</span>
          <span className="label">{link.label}</span>
        </NavLink>
      ))}
      <button onClick={handleLogout} className="nav-item border-0 bg-transparent text-danger w-100 text-start">
        <span className="icon"><FaSignOutAlt /></span>
        <span className="label">Logout</span>
      </button>
    </nav>
  );
};

export default DriverSidebar;
