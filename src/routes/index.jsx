import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/auth/login";
import Registration from "../pages/auth/registration";
import Dashboard from "../pages/dashboard";
import Error404 from "../pages/errors/error404";
import PrivateRoute from "./protectRoute";

export const router = createBrowserRouter([
  {
    errorElement: <Error404 />, // fallback for unknown routes
    children: [
      {
        element: <PrivateRoute isAuth={false} />, // Public routes
        children: [
          { index: true, element: <Login /> },
          { path: "registration", element: <Registration /> },
        ],
      },
      {
        element: <PrivateRoute isAuth={true} />, // Private routes
        children: [{ path: "dashboard", element: <Dashboard /> }],
      },
    ],
  },
]);
