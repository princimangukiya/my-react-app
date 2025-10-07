import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = ({ isAuth }) => {
  const isAuthenticated = localStorage.getItem("token");
  return isAuthenticated && isAuth ? (
    <Outlet />
  ) : isAuthenticated && !isAuth ? (
    <Navigate to="/dashboard" replace />
  ) : !isAuth ? (
    <Outlet />
  ) : (
    <Navigate to="/" replace />
  );
};

export default PrivateRoute;
