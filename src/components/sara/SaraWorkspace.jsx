import React from "react";
import { Sparkles } from "lucide-react";
import SaraChatSidebar from "./Chat/SaraChatSidebar";
import SaraChatWindow from "./Chat/SaraChatWindow";

export default function SaraWorkspace() {
  return (
    <div style={{ display: "flex", height: "calc(100vh - 70px)", background: "#F7F8FA" }}>
      <SaraChatSidebar />

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: 20, borderBottom: "1px solid #EEF2F7", background: "#fff" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Sparkles size={24} color="#7C3AED" />
            <span style={{ fontSize: 18, fontWeight: 700 }}>Sara — Image & Mockup Assistant</span>
          </div>
          <p style={{ color: "#64748B", marginTop: 4, margin: 0 }}>I can generate ad creatives, banners & mockups using your brand kit.</p>
        </div>

        <div style={{ flex: 1 }}>
          <SaraChatWindow />
        </div>
      </div>
    </div>
  );
}
