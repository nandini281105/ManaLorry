import "./Sidebar.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";

import {
  FaTachometerAlt,
  FaUsers,
  FaTruck,
  FaRoute,
  FaUserTie,
  FaMoneyBillWave,
  FaTools,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { logout, user } = useAuth();

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate("/login");
  };

  const getIsActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + "/");
  };

  return (
    <div className="sidebar">
      {/* Logo */}
      <div className="logo text-center py-4">
        <h2>
          🚛 <span className="white">MANA</span>{" "}
          <span className="yellow">LORRY</span>
        </h2>
        <small className="logo-subtitle text-muted">{t("dashboard.sub_title")}</small>
      </div>

      {/* Menu */}
      <ul className="menu">
        <li className={getIsActive("/admin/dashboard") || location.pathname === "/admin" ? "active" : ""}>
          <Link to="/admin/dashboard">
            <FaTachometerAlt />
            <span>{t("menu.dashboard")}</span>
          </Link>
        </li>

        <li className={getIsActive("/admin/drivers") ? "active" : ""}>
          <Link to="/admin/drivers">
            <FaUsers />
            <span>{t("menu.drivers")}</span>
          </Link>
        </li>

        <li className={getIsActive("/admin/lorries") ? "active" : ""}>
          <Link to="/admin/lorries">
            <FaTruck />
            <span>{t("menu.lorries")}</span>
          </Link>
        </li>

        <li className={getIsActive("/admin/trips") ? "active" : ""}>
          <Link to="/admin/trips">
            <FaRoute />
            <span>{t("menu.trips")}</span>
          </Link>
        </li>

        <li className={getIsActive("/admin/customers") ? "active" : ""}>
          <Link to="/admin/customers">
            <FaUserTie />
            <span>{t("menu.customers")}</span>
          </Link>
        </li>

        <li className={getIsActive("/admin/payments") ? "active" : ""}>
          <Link to="/admin/payments">
            <FaMoneyBillWave />
            <span>{t("menu.payments")}</span>
          </Link>
        </li>

        <li className={getIsActive("/admin/maintenance") ? "active" : ""}>
          <Link to="/admin/maintenance">
            <FaTools />
            <span>{t("menu.maintenance")}</span>
          </Link>
        </li>

        <li className={getIsActive("/admin/reports") ? "active" : ""}>
          <Link to="/admin/reports">
            <FaChartBar />
            <span>{t("menu.reports")}</span>
          </Link>
        </li>

        <li className={getIsActive("/admin/settings") ? "active" : ""}>
          <Link to="/admin/settings">
            <FaCog />
            <span>{t("menu.settings")}</span>
          </Link>
        </li>
      </ul>

      {/* Admin Quick Profile Box */}
      <div className="admin-profile px-3 py-2 border-top bg-dark bg-opacity-25 d-flex align-items-center gap-2">
        <i className="bi bi-person-circle fs-3 text-warning"></i>
        <div className="overflow-hidden">
          <h5 className="m-0 text-white text-truncate" style={{ fontSize: "14px" }}>
            {user?.full_name || "Administrator"}
          </h5>
          <p className="m-0 text-white-50 text-truncate" style={{ fontSize: "12px" }}>
            {user?.email || "admin@manalorry.com"}
          </p>
        </div>
      </div>

      {/* Logout */}
      <div className="logout border-top">
        <a href="#logout" onClick={handleLogout}>
          <FaSignOutAlt />
          <span>{t("menu.logout")}</span>
        </a>
      </div>
    </div>
  );
}

export default Sidebar;