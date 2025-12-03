import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import Profile from "./pages/profile/Profile";
import NotFound from "./pages/NotFound";
import SteveAIPage from "./pages/ai/steve/SteveAIPage";
import SaraAIPage from "./pages/ai/sara/SaraAIPage";

export default function RoutesIndex() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/ai/steve" replace />} />
      <Route path="/auth/register" element={<Register />} />
      <Route path="/auth/login" element={<Login />} />

      <Route path="/ai/steve" element={<ProtectedRoute><SteveAIPage /></ProtectedRoute>} />
      <Route path="/ai/sara" element={<ProtectedRoute><SaraAIPage /></ProtectedRoute>} />

      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
