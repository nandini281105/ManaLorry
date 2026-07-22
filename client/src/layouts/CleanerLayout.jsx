import { Outlet } from "react-router-dom";
import CleanerSidebar from "../pages/cleaner/Sidebar";
import "./CleanerLayout.css";

const CleanerLayout = () => (
  <div className="cleaner-layout">
    <CleanerSidebar />
    <div className="cleaner-layout__content">
      <Outlet />
    </div>
  </div>
);

export default CleanerLayout;
