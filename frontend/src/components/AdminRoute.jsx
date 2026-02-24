// src/components/AdminRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // adjust path if needed

export default function AdminRoute() {
  const { token, user } = useAuth();

  if (!token) return <Navigate to="/signin" replace />;

  // user might be null on refresh until loaded
  if (!user) return null;

  if (user.role !== "admin") return <Navigate to="/403" replace />;

  return <Outlet />;
}