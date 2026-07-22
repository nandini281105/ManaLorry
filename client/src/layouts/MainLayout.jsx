import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

function MainLayout({ children }) {
  return (
    <>
      <Header />

      <div className="d-flex">
        <Sidebar />

        <div className="container-fluid p-4">
          {children}
        </div>
      </div>
    </>
  );
}

export default MainLayout;