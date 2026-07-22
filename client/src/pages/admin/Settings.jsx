import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";
import "./Settings.css";

import {
  FaUser,
  FaLock,
  FaBuilding,
  FaGlobe,
  FaPalette,
  FaSave,
  FaKey,
} from "react-icons/fa";

function Settings() {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();

  const currentLang = i18n.language || "en";

  // State for user profile details
  const [profile, setProfile] = useState({
    fullName: user?.full_name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    username: user?.username || "",
  });

  // State for changing password
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // State for company details
  const [company, setCompany] = useState({
    name: localStorage.getItem("companyName") || "Mana Lorry Transport Ltd.",
    address: localStorage.getItem("companyAddress") || "Kukatpally, Hyderabad, India",
    gst: localStorage.getItem("companyGST") || "37AAAAA0000A1Z1",
  });

  const [passwordMessage, setPasswordMessage] = useState({ text: "", type: "" });
  const [profileMessage, setProfileMessage] = useState({ text: "", type: "" });
  const [companyMessage, setCompanyMessage] = useState({ text: "", type: "" });

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleCompanyChange = (e) => {
    setCompany({ ...company, [e.target.name]: e.target.value });
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("language", lng);
  };

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setPasswordMessage({ text: "", type: "" });

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordMessage({ text: "New passwords do not match!", type: "danger" });
      return;
    }

    try {
      // Get jwt token from localStorage
      const token = user?.token || JSON.parse(localStorage.getItem("user"))?.token;
      
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      const res = await api.post("/auth/change-password", {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      }, config);

      setPasswordMessage({ text: res.data.message || "Password updated successfully!", type: "success" });
      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      console.log(err);
      setPasswordMessage({
        text: err.response?.data?.message || "Failed to update password. Verify your current password.",
        type: "danger",
      });
    }
  };

  const handleSaveCompany = (e) => {
    e.preventDefault();
    localStorage.setItem("companyName", company.name);
    localStorage.setItem("companyAddress", company.address);
    localStorage.setItem("companyGST", company.gst);
    setCompanyMessage({ text: "Company details updated successfully!", type: "success" });
    setTimeout(() => setCompanyMessage({ text: "", type: "" }), 3000);
  };

  return (
    <div className="settings-page container-fluid py-4">
      <div className="row g-4">
        {/* Left Column: Profile & Password */}
        <div className="col-12 col-lg-6">
          {/* Profile Section */}
          <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 bg-white">
            <h4 className="border-bottom pb-2 mb-3 text-primary d-flex align-items-center gap-2">
              <FaUser /> {t("settings.profile_section")}
            </h4>
            <form>
              <div className="mb-3">
                <label className="form-label">{t("settings.full_name")}</label>
                <input
                  type="text"
                  className="form-control"
                  name="fullName"
                  value={profile.fullName}
                  disabled
                />
              </div>
              <div className="mb-3">
                <label className="form-label">{t("settings.email")}</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={profile.email}
                  disabled
                />
              </div>
              <div className="mb-3">
                <label className="form-label">{t("settings.phone")}</label>
                <input
                  type="text"
                  className="form-control"
                  name="phone"
                  value={profile.phone}
                  disabled
                />
              </div>
              <div className="mb-3">
                <label className="form-label">{t("settings.username")}</label>
                <input
                  type="text"
                  className="form-control"
                  name="username"
                  value={profile.username}
                  disabled
                />
              </div>
            </form>
          </div>

          {/* Change Password Section */}
          <div className="card shadow-sm border-0 rounded-4 p-4 bg-white">
            <h4 className="border-bottom pb-2 mb-3 text-danger d-flex align-items-center gap-2">
              <FaKey /> {t("settings.password_section")}
            </h4>
            {passwordMessage.text && (
              <div className={`alert alert-${passwordMessage.type} py-2`} role="alert">
                {passwordMessage.text}
              </div>
            )}
            <form onSubmit={handleUpdatePassword}>
              <div className="mb-3">
                <label className="form-label">{t("settings.current_password")}</label>
                <input
                  type="password"
                  className="form-control"
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">{t("settings.new_password")}</label>
                <input
                  type="password"
                  className="form-control"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">{t("settings.confirm_new_password")}</label>
                <input
                  type="password"
                  className="form-control"
                  name="confirmPassword"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn-danger w-100 rounded-pill mt-2">
                <FaSave className="me-2" /> {t("settings.btn_update_password")}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Company, Theme & Language */}
        <div className="col-12 col-lg-6">
          {/* Company Details */}
          <div className="card shadow-sm border-0 rounded-4 p-4 mb-4 bg-white">
            <h4 className="border-bottom pb-2 mb-3 text-warning d-flex align-items-center gap-2">
              <FaBuilding /> {t("settings.company_section")}
            </h4>
            {companyMessage.text && (
              <div className={`alert alert-${companyMessage.type} py-2`} role="alert">
                {companyMessage.text}
              </div>
            )}
            <form onSubmit={handleSaveCompany}>
              <div className="mb-3">
                <label className="form-label">{t("settings.company_name")}</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={company.name}
                  onChange={handleCompanyChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">{t("settings.company_address")}</label>
                <textarea
                  className="form-control"
                  name="address"
                  rows="3"
                  value={company.address}
                  onChange={handleCompanyChange}
                  required
                ></textarea>
              </div>
              <div className="mb-3">
                <label className="form-label">{t("settings.gst_no")}</label>
                <input
                  type="text"
                  className="form-control"
                  name="gst"
                  value={company.gst}
                  onChange={handleCompanyChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn-warning w-100 text-white rounded-pill mt-2">
                <FaSave className="me-2" /> {t("settings.btn_update_company")}
              </button>
            </form>
          </div>

          {/* Preferences (Language & Theme) */}
          <div className="card shadow-sm border-0 rounded-4 p-4 bg-white">
            <h4 className="border-bottom pb-2 mb-3 text-info d-flex align-items-center gap-2">
              <FaGlobe /> {t("settings.lang_section")}
            </h4>
            
            {/* Language switches */}
            <div className="mb-4">
              <label className="form-label d-block">{t("settings.lang_section")}</label>
              <div className="btn-group w-100" role="group">
                <button
                  type="button"
                  className={`btn rounded-start-pill ${currentLang === "en" ? "btn-primary" : "btn-outline-primary"}`}
                  onClick={() => changeLanguage("en")}
                >
                  🌐 English
                </button>
                <button
                  type="button"
                  className={`btn rounded-end-pill ${currentLang === "te" ? "btn-primary" : "btn-outline-primary"}`}
                  onClick={() => changeLanguage("te")}
                >
                  తెలుగు (Telugu)
                </button>
              </div>
            </div>

            {/* Theme switcher */}
            <h4 className="border-bottom pb-2 mb-3 text-secondary d-flex align-items-center gap-2">
              <FaPalette /> {t("settings.theme_section")}
            </h4>
            <div className="d-flex justify-content-between align-items-center">
              <span>{t("settings.dark_mode")} (Future)</span>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  id="darkModeSwitch"
                  disabled
                  style={{ width: "2.5em", height: "1.25em" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
