import React from "react";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Navbar.css";

const Navbar = ({ title }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="cleaner-navbar d-flex align-items-center justify-content-between px-4 py-3 mb-4 bg-white border border-secondary border-opacity-25 rounded-4 shadow-sm">
      <div className="d-flex align-items-center gap-2">
        <h4 className="m-0 text-black font-weight-bold" style={{ color: "#000000" }}>{title}</h4>
      </div>
      <div className="d-flex align-items-center gap-3">
        <div className="d-flex align-items-center gap-2 bg-light px-3 py-1.5 rounded-pill border border-secondary border-opacity-25">
          <FaUserCircle className="text-primary" size={22} />
          <span className="text-black font-weight-bold" style={{ fontSize: "14px", color: "#000000" }}>
            {user?.full_name || "Cleaner Portal"}
          </span>
        </div>
        <button 
          onClick={handleLogout}
          className="btn btn-sm border-0 bg-transparent text-danger d-flex align-items-center gap-1 px-2"
          title="Logout"
        >
          <FaSignOutAlt size={18} />
          <span className="d-none d-sm-inline font-weight-bold" style={{ fontSize: "13px" }}>Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
