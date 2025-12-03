import React from "react";
import { UI_TOKENS } from "../../constants/uiTokens";

export default function Header() {
  return (
    <header style={{
      background: UI_TOKENS.surface,
      borderBottom: "1px solid #EEF2F7",
      padding: "14px 24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          background: `linear-gradient(135deg, ${UI_TOKENS.primary}, #4D7CFF)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontWeight: 700
        }}>
          A
        </div>
        <div style={{ fontWeight: 700, fontSize: 18, color: UI_TOKENS.primary }}>AdzBasket</div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 999, background: "#EEF2FF",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: UI_TOKENS.primary, fontWeight: 600, fontSize: 14
        }}>
          A
        </div>
      </div>
    </header>
  );
}
