import React, { useState } from "react";
import { FaUserCog, FaKey, FaLanguage, FaMoon, FaShieldAlt, FaSignOutAlt, FaBell } from "react-icons/fa";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import "./Settings.css";

const Settings = () => {
  const [language, setLanguage] = useState("en");
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = () => alert("Logging out…");

  return (
    <div className="cleaner-settings d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-4">
        <Navbar title="Settings" />
        <h4 className="mb-4">Account Settings</h4>

        {/* Profile Settings */}
        <section className="card p-3 mb-4 shadow-sm">
          <h5 className="mb-3"><FaUserCog className="me-2" />Profile Settings</h5>
          <p>Update your name, photo, contact details – future form.</p>
          <button className="btn btn-outline-primary btn-sm">Edit Profile</button>
        </section>

        {/* Change Password */}
        <section className="card p-3 mb-4 shadow-sm">
          <h5 className="mb-3"><FaKey className="me-2" />Change Password</h5>
          <p>Enter current password and new password – future form.</p>
          <button className="btn btn-outline-primary btn-sm">Change Password</button>
        </section>

        {/* Language */}
        <section className="card p-3 mb-4 shadow-sm">
          <h5 className="mb-3"><FaLanguage className="me-2" />Language</h5>
          <select
            className="form-select w-25"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="en">English</option>
            <option value="te">తెలుగు (Telugu)</option>
          </select>
        </section>

        {/* Notification Settings */}
        <section className="card p-3 mb-4 shadow-sm">
          <h5 className="mb-3"><FaBell className="me-2" />Notification Settings</h5>
          <p>Enable/disable push/email notifications – future toggle.</p>
        </section>

        {/* Dark Mode Placeholder */}
        <section className="card p-3 mb-4 shadow-sm">
          <h5 className="mb-3"><FaMoon className="me-2" />Dark Mode</h5>
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              id="darkMode"
              checked={darkMode}
              onChange={(e) => setDarkMode(e.target.checked)}
            />
            <label className="form-check-label" htmlFor="darkMode">
              Enable Dark Theme (placeholder)
            </label>
          </div>
        </section>

        {/* Privacy Settings */}
        <section className="card p-3 mb-4 shadow-sm">
          <h5 className="mb-3"><FaShieldAlt className="me-2" />Privacy Settings</h5>
          <p>Manage data sharing, visibility – future implementation.</p>
        </section>

        <button className="btn btn-danger mt-3" onClick={handleLogout}>
          <FaSignOutAlt className="me-2" />Logout
        </button>
      </div>
    </div>
  );
};

export default Settings;
