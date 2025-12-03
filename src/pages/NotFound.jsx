import React from "react";
import { Link } from "react-router-dom";
import { UI_TOKENS } from "../constants/uiTokens";

export default function NotFound() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: 16,
      padding: 40
    }}>
      <h1 style={{ fontSize: 72, margin: 0, color: UI_TOKENS.primary }}>404</h1>
      <p style={{ fontSize: 18, color: UI_TOKENS.muted, margin: 0 }}>Page not found</p>
      <Link to="/ai/steve" style={{
        color: UI_TOKENS.primary,
        textDecoration: "none",
        fontWeight: 600,
        padding: "10px 20px",
        borderRadius: 8,
        border: `2px solid ${UI_TOKENS.primary}`,
        marginTop: 8
      }}>
        Go to Home
      </Link>
    </div>
  );
}
