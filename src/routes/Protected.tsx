import React from "react";
import { Navigate, PathRouteProps } from "react-router-dom";

interface ProtectedRouteProps extends PathRouteProps {
  element: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ element }) => {
  const accessToken = localStorage.getItem("accessToken");
  return accessToken ? <>{element}</> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
