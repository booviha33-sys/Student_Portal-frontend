
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({
  roles,
  allowedRoles,
  children
}) {
  const { user, loading } = useAuth();
  const location = useLocation();

  const permittedRoles = allowedRoles || roles;

  if (loading) {
    return (
      <div className="page-loader">
        <span className="spinner" />
        Checking your session…
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  const userRole = (user.role || "").toLowerCase();

  if (
    permittedRoles &&
    !permittedRoles.map((role) => role.toLowerCase()).includes(userRole)
  ) {
    return <Navigate to="/" replace />;
  }

  return children || null;
}
