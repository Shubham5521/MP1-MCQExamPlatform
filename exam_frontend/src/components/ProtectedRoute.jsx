import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRole }) => {
  const role = localStorage.getItem("role");

  // ❌ If no role stored, user is not logged in
  if (!role) {
    return <Navigate to="/" replace />;
  }

  // ❌ If user’s role doesn’t match the allowed role, block access
  if (allowedRole && role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  // ✅ Otherwise allow access
  return children;
};

export default ProtectedRoute;
