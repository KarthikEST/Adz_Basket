import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Bot, Sparkles, User, LogOut } from "lucide-react";
import { UI_TOKENS } from "../../constants/uiTokens";
import { useAuthStore } from "../../stores/authStore";

export default function SidebarMinimal() {
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);

  const handleLogout = async () => {
    await logout();
    navigate("/auth/login");
  };

  return (
    <aside style={{
      width: 260, background: UI_TOKENS.surface, borderRight: "1px solid #EEF2F7", padding: 20, minHeight: "calc(100vh - 64px)", display: "flex", flexDirection: "column"
    }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontWeight: 700, fontSize: 16, color: UI_TOKENS.primary }}>AdzBasket</div>
        <div style={{ fontSize: 12, color: "#94A3B8", marginTop: 4 }}>AI-Powered Ads</div>
      </div>

      <nav style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        <NavLink to="/ai/steve" style={({isActive}) => ({
          padding: "12px 14px",
          borderRadius: UI_TOKENS.radius,
          display: "flex",
          gap: 10,
          alignItems: "center",
          textDecoration: "none",
          background: isActive ? "#EEF2FF" : "transparent",
          color: isActive ? UI_TOKENS.primary : UI_TOKENS.textPrimary,
          fontWeight: isActive ? 600 : 400,
          transition: "all 0.2s"
        })}>
          <Bot size={18} /> <span>Steve AI</span>
        </NavLink>

        <NavLink to="/ai/sara" style={({isActive}) => ({
          padding: "12px 14px",
          borderRadius: UI_TOKENS.radius,
          display: "flex",
          gap: 10,
          alignItems: "center",
          textDecoration: "none",
          background: isActive ? "#EEF2FF" : "transparent",
          color: isActive ? UI_TOKENS.primary : UI_TOKENS.textPrimary,
          fontWeight: isActive ? 600 : 400,
          transition: "all 0.2s"
        })}>
          <Sparkles size={18} /> <span>Sara AI</span>
        </NavLink>

        <div style={{ flex: 1 }} />

        <NavLink to="/profile" style={({isActive}) => ({
          padding: "12px 14px",
          borderRadius: UI_TOKENS.radius,
          display: "flex",
          gap: 10,
          alignItems: "center",
          textDecoration: "none",
          background: isActive ? "#EEF2FF" : "transparent",
          color: isActive ? UI_TOKENS.primary : UI_TOKENS.textPrimary,
          fontWeight: isActive ? 600 : 400,
          transition: "all 0.2s"
        })}>
          <User size={18} /> <span>Profile</span>
        </NavLink>

        <button onClick={handleLogout} style={{
          padding: "12px 14px",
          borderRadius: UI_TOKENS.radius,
          display: "flex",
          gap: 10,
          alignItems: "center",
          background: "transparent",
          border: "none",
          color: UI_TOKENS.muted,
          cursor: "pointer",
          textAlign: "left",
          transition: "all 0.2s"
        }}>
          <LogOut size={18} /> <span>Logout</span>
        </button>
      </nav>
    </aside>
  );
}
