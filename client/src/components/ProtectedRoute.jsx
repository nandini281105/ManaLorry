import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();

  if (!user) {
    // Not logged in, redirect to login
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Role not allowed, redirect to respective dashboard
    if (user.role === "admin") {
      return <Navigate to="/admin" replace />;
    } else if (user.role === "driver") {
      return <Navigate to="/driver" replace />;
    } else if (user.role === "cleaner") {
      return <Navigate to="/cleaner" replace />;
    }
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;