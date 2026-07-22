import { Routes, Route, Navigate } from "react-router-dom";

// Common Pages
import LandingPage from "./pages/LandingPage";
import Login from "./pages/common/Login";
import ForgotPassword from "./pages/common/ForgotPassword";
import Register from "./pages/common/Register";

// Dashboards
import AdminDashboard from "./pages/admin/Dashboard";
import DriverDashboard from "./pages/driver/Dashboard";
import MyTrips from "./pages/driver/MyTrips";
import TripDetails from "./pages/driver/TripDetails";
import FuelEntry from "./pages/driver/FuelEntry";
import Expenses from "./pages/driver/Expenses";
import VehicleInspection from "./pages/driver/VehicleInspection";
import Notifications from "./pages/driver/Notifications";
import Profile from "./pages/driver/Profile";
import DriverSettings from "./pages/driver/Settings";
import TripHistory from "./pages/driver/TripHistory";

// Cleaner Pages
import CleanerDashboard from "./pages/cleaner/Dashboard";
import CleanerAssignedTrips from "./pages/cleaner/AssignedTrips";
import CleanerVehicleCleaning from "./pages/cleaner/VehicleCleaning";
import CleanerLoadingUnloading from "./pages/cleaner/LoadingUnloading";
import CleanerMaintenanceReports from "./pages/cleaner/MaintenanceRepotrs";
import CleanerNotifications from "./pages/cleaner/Notifications";
import CleanerProfile from "./pages/cleaner/Profile";
import CleanerSettings from "./pages/cleaner/Settings";

// Admin Pages
import Drivers from "./pages/admin/Drivers";
import AddDriver from "./pages/admin/AddDriver";
import EditDriver from "./pages/admin/EditDriver";
import Lorries from "./pages/admin/Lorries";
import AddLorry from "./pages/admin/AddLorry";
import EditLorry from "./pages/admin/EditLorry";
import Trips from "./pages/admin/Trips";
import AddTrip from "./pages/admin/AddTrip";
import EditTrip from "./pages/admin/EditTrip";
import AdminSettings from "./pages/admin/Settings";
import Deliveries from "./pages/admin/Deliveries";
import Fuel from "./pages/admin/Fuel";
import Reports from "./pages/admin/Reports";
import AdminCustomers from "./pages/admin/Customers";
import AdminPayments from "./pages/admin/Payments";
import AdminMaintenance from "./pages/admin/Maintenance";

// Layouts & Authentication
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./layouts/AdminLayout";
import DriverLayout from "./layouts/DriverLayout";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/register" element={<Register />} />

      {/* Admin Dashboard Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          </ProtectedRoute>
        }
      />

      {/* Admin Driver Management Routes */}
      <Route
        path="/admin/drivers"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <Drivers />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/add-driver"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <AddDriver />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/edit-driver/:id"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <EditDriver />
            </AdminLayout>
          </ProtectedRoute>
        }
      />

      {/* Admin Lorry Management Routes */}
      <Route
        path="/admin/lorries"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <Lorries />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/add-lorry"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <AddLorry />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/edit-lorry/:id"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <EditLorry />
            </AdminLayout>
          </ProtectedRoute>
        }
      />

      {/* Admin Trip Management Routes */}
      <Route
        path="/admin/trips"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <Trips />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/add-trip"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <AddTrip />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/edit-trip/:id"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <EditTrip />
            </AdminLayout>
          </ProtectedRoute>
        }
      />

      {/* Other Admin Module Routes */}
      <Route
        path="/admin/customers"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <AdminCustomers />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/payments"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <AdminPayments />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/maintenance"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <AdminMaintenance />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/deliveries"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <Deliveries />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/fuel"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <Fuel />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/reports"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <Reports />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout>
              <AdminSettings />
            </AdminLayout>
          </ProtectedRoute>
        }
      />

      {/* Driver Routes with layout */}
      <Route path="/driver" element={<ProtectedRoute allowedRoles={["driver"]}><DriverLayout /></ProtectedRoute>}>
        <Route index element={<DriverDashboard />} />
        <Route path="my-trips" element={<MyTrips />} />
        <Route path="trip/:id" element={<TripDetails />} />
        <Route path="fuel-entry" element={<FuelEntry />} />
        <Route path="expenses" element={<Expenses />} />
        <Route path="inspection" element={<VehicleInspection />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<DriverSettings />} />
        <Route path="history" element={<TripHistory />} />
      </Route>

      {/* Cleaner Dashboard Routes */}
      <Route
        path="/cleaner"
        element={
          <ProtectedRoute allowedRoles={["cleaner"]}>
            <CleanerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cleaner/dashboard"
        element={
          <ProtectedRoute allowedRoles={["cleaner"]}>
            <CleanerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cleaner/assigned-trips"
        element={
          <ProtectedRoute allowedRoles={["cleaner"]}>
            <CleanerAssignedTrips />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cleaner/vehicle-cleaning"
        element={
          <ProtectedRoute allowedRoles={["cleaner"]}>
            <CleanerVehicleCleaning />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cleaner/loading-unloading"
        element={
          <ProtectedRoute allowedRoles={["cleaner"]}>
            <CleanerLoadingUnloading />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cleaner/maintenance"
        element={
          <ProtectedRoute allowedRoles={["cleaner"]}>
            <CleanerMaintenanceReports />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cleaner/maintenance-reports"
        element={
          <ProtectedRoute allowedRoles={["cleaner"]}>
            <CleanerMaintenanceReports />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cleaner/notifications"
        element={
          <ProtectedRoute allowedRoles={["cleaner"]}>
            <CleanerNotifications />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cleaner/profile"
        element={
          <ProtectedRoute allowedRoles={["cleaner"]}>
            <CleanerProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cleaner/settings"
        element={
          <ProtectedRoute allowedRoles={["cleaner"]}>
            <CleanerSettings />
          </ProtectedRoute>
        }
      />

      {/* Fallback Catch-all Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;