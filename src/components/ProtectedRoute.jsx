import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute() {
  const { isMember, loading } = useAuth();

  // Wait until Firebase has checked the saved login, otherwise a refresh would bounce the user out
  if (loading) return <p className="py-20 text-center text-slate-400">Loading your workspace...</p>;

  return isMember ? <Outlet /> : <Navigate to="/login" replace />;
}
