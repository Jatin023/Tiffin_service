import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, role }) {
  const { user, loading } = useAuth();

 
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        Checking authentication...
      </div>
    );
  }

  const token = localStorage.getItem("token");

   
  if (!user && token) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        Restoring your session...
      </div>
    );
  }

  
  if (!user && !token) {
    return <Navigate to="/login" replace />;
  }

  
  if (role && user && user.role !== role) {
    return (
      <Navigate
        to={user.role === "admin" ? "/admin/dashboard" : "/customer"}
        replace
      />
    );
  }

  
  return children;
}
