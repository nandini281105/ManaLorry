import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Topbar.css"; // Ensure styles are active

function Topbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const currentLang = i18n.language || "en";

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("language", lng);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Get dynamic page title
  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes("/admin/drivers")) return t("menu.drivers");
    if (path.includes("/admin/lorries")) return t("menu.lorries");
    if (path.includes("/admin/trips")) return t("menu.trips");
    if (path.includes("/admin/customers")) return t("menu.customers");
    if (path.includes("/admin/payments")) return t("menu.payments");
    if (path.includes("/admin/fuel")) return t("menu.fuel");
    if (path.includes("/admin/maintenance")) return t("menu.maintenance");
    if (path.includes("/admin/expenses")) return t("menu.expenses");
    if (path.includes("/admin/reports")) return t("menu.reports");
    if (path.includes("/admin/settings")) return t("menu.settings");
    return t("menu.dashboard");
  };

  return (
    <div className="topbar d-flex justify-content-between align-items-center px-4">
      <div className="topbar-title">
        <h3 className="m-0 font-weight-bold text-primary">{getPageTitle()}</h3>
      </div>

      <div className="topbar-actions d-flex align-items-center gap-3">
        {/* Language Switcher */}
        <div className="language-selector d-flex align-items-center bg-light border rounded px-2">
          <i className="bi bi-globe me-1 text-secondary"></i>
          <select
            value={currentLang}
            onChange={(e) => changeLanguage(e.target.value)}
            className="form-select form-select-sm border-0 bg-transparent py-0"
            style={{ cursor: "pointer", fontSize: "14px", outline: "none", boxShadow: "none" }}
          >
            <option value="en">English</option>
            <option value="te">తెలుగు</option>
          </select>
        </div>

        {/* User profile dropdown and notifications */}
        <div className="d-flex align-items-center gap-3 text-secondary">
          <button className="btn btn-link p-0 text-secondary position-relative">
            <i className="bi bi-bell-fill fs-5"></i>
            <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle"></span>
          </button>
          
          <div className="d-flex align-items-center gap-2 border-start ps-3">
            <div className="text-end d-none d-md-block">
              <div className="fw-bold text-dark" style={{ fontSize: "14px" }}>
                {user?.full_name || "Administrator"}
              </div>
              <small className="text-muted text-uppercase" style={{ fontSize: "11px" }}>
                {user?.role || "Admin"}
              </small>
            </div>
            <i className="bi bi-person-circle fs-3 text-primary" style={{ cursor: "pointer" }} onClick={() => navigate("/admin/settings")}></i>
          </div>

          <button className="btn btn-outline-danger btn-sm rounded-pill ms-2" onClick={handleLogout}>
            <i className="bi bi-box-arrow-right me-1"></i> {t("menu.logout")}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Topbar;