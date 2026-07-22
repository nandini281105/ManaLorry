import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";
import "../styles/admin.css";

function AdminLayout({ children }) {
  return (
    <div className="admin-layout">
      <Sidebar />

      <div className="main-content">
        <Topbar />

        <div className="content-area">
          {children}
        </div>

        <Footer />
      </div>
    </div>
  );
}

export default AdminLayout;