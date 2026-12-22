import { Navigate, Outlet } from "react-router-dom";
import { getStoredUser } from "../api";

function RoleBasedRoutes({ allowedRoles }) {
  const user = getStoredUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorised" replace />;
  }

  return <Outlet />;
}

export default RoleBasedRoutes;
