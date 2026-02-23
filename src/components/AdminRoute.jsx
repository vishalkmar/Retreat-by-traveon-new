import { Navigate, Outlet } from "react-router-dom";


export default function AdminRoute() {


  const isAuthenticated = Boolean(user && token);
  const isAdmin = user?.userType === "Admin";

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return isAdmin ? <Outlet /> : <Navigate to="/" replace />;
}
