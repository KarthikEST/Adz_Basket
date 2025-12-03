import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../stores/authStore";

export default function ProtectedRoute({ children }) {
  const user = useAuthStore((s) => s.user);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    (async () => {
      await useAuthStore.getState().init();
      setInitialized(true);
    })();
  }, []);

  if (!initialized) return <div style={{ padding: 40, textAlign: "center", color: "#64748B" }}>Loading...</div>;
  if (!user) return <Navigate to="/auth/login" />;
  return children;
}
