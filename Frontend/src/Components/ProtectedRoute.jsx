import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../Context/Auth/AuthContext.js";
import { HOME_BY_ROLE } from "../Pages/Auth/authPaths.js";

export default function ProtectedRoute({ allowedRoles, children }) {
  const { user, logoutPending } = useAuth();
  const location = useLocation();

  if (!user) {
    return (
      <Navigate
        to={logoutPending ? "/" : "/login"}
        replace
        state={{ from: location.pathname + location.search }}
      />
    );
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const fallbackHome = HOME_BY_ROLE[user.role] || "/";
    return <Navigate to={fallbackHome} replace />;
  }

  return children;
}