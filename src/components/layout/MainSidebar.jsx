import React, { useState, useEffect } from "react";
import { Bot, Sparkles, Grid, User, Menu } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../stores/authStore";

export default function MainSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const loc = useLocation();
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);

  useEffect(() => {
    const s = localStorage.getItem("adz_sidebar_collapsed");
    if (s) setCollapsed(s === "1");
  }, []);

  useEffect(() => {
    localStorage.setItem("adz_sidebar_collapsed", collapsed ? "1" : "0");
  }, [collapsed]);

  const nav = [
    { to: "/ai/steve", label: "Steve AI", icon: <Bot size={18} /> },
    { to: "/ai/sara", label: "Sara AI", icon: <Sparkles size={18} /> },
  ];

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div style={{
      width: collapsed ? 72 : 240,
      transition: "width 220ms ease",
      background: "#fff",
      borderRight: "1px solid #EEF2F7",
      height: "100vh",
      position: "relative",
      paddingTop: 18,
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column"
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: collapsed ? "center" : "space-between", padding: "0 16px", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            background: "#3B82F6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontWeight: 700,
            fontSize: 18
          }}>{collapsed ? "A" : "Adz"}</div>
          {!collapsed && <div style={{ fontWeight: 700 }}>AdzBasket</div>}
        </div>

        <button onClick={() => setCollapsed(!collapsed)} aria-label="Toggle sidebar" style={{
          border: "none", background: "transparent", cursor: "pointer", padding: 8
        }}>
          <Menu size={18} color="#64748B" />
        </button>
      </div>

      <nav style={{ display: "flex", flexDirection: "column", gap: 8, padding: "0 8px" }}>
        {nav.map((n) => {
          const active = loc.pathname.startsWith(n.to);
          return (
            <Link to={n.to} key={n.to} style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: collapsed ? "10px 8px" : "10px 12px",
              borderRadius: 10,
              textDecoration: "none",
              color: active ? "#0f172a" : "#475569",
              background: active ? "#EEF2FF" : "transparent"
            }}>
              <div style={{ width: 36, display: "flex", justifyContent: "center" }}>{n.icon}</div>
              {!collapsed && <span style={{ fontWeight: 600 }}>{n.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div style={{ marginTop: "auto", padding: 12 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: collapsed ? "center" : "flex-start" }}>
          <User size={18} />
          {!collapsed && <div style={{ fontSize: 14 }}>User</div>}
        </div>
        {!collapsed && (
          <div style={{ marginTop: 12 }}>
            <Link to="/profile" style={{ textDecoration: "none", color: "#475569", fontSize: 14 }}>
              Profile
            </Link>
            <div style={{ height: 8 }} />
            <button onClick={handleLogout} style={{ background: "transparent", border: "none", color: "#ef4444", fontSize: 14, cursor: "pointer", padding: 0 }}>
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
