import { Navigate, Outlet } from "react-router-dom";
import { getStoredUser } from "../api";

function ProtectedRoutes() {
  const user = getStoredUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoutes;
