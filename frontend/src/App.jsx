import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import LandingPage from "./pages/LandingPage";

import AdminDashboard from "./pages/AdminDashboard";
import ManageMenu from "./components/ManageMenu";
import AdminUsers from "./pages/AdminUsers"; // ✅ Only this needed now

import CustomerDashboard from "./pages/CustomerDashboard";
import TiffinDetail from "./pages/TiffinDetail";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* 🌐 PUBLIC ROUTES */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          {/* 🧑‍🍳 ADMIN ROUTES */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/manage-menu"
            element={
              <ProtectedRoute role="admin">
                <ManageMenu />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute role="admin">
                <AdminUsers />
              </ProtectedRoute>
            }
          />

          {/* Redirect /admin → /admin/dashboard */}
          <Route path="/admin" element={<Navigate to="/admin/dashboard" />} />

          {/* 👤 CUSTOMER ROUTES */}
          <Route
            path="/customer"
            element={
              <ProtectedRoute role="customer">
                <CustomerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tiffin/:id"
            element={
              <ProtectedRoute role="customer">
                <TiffinDetail />
              </ProtectedRoute>
            }
          />

          {/* 🔁 FALLBACK ROUTE */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
