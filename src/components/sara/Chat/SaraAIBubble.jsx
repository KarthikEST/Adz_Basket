import React from "react";
import { formatTime } from "../../../utils/time";

export default function SaraAIBubble({ msg }) {
  return (
    <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: 12 }}>
      <div style={{ marginRight: 10 }}>
        <div style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          background: "#F5F3FF",
          color: "#7C3AED",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 20
        }}>
          ✨
        </div>
      </div>
      <div style={{
        maxWidth: "78%",
        background: "#FFFFFF",
        padding: 14,
        borderRadius: 16,
        border: "1px solid #E5EAF1",
        boxShadow: "0 2px 8px rgba(15,23,42,0.04)",
        whiteSpace: "pre-wrap"
      }}>
        {msg.content?.text}
        <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 8 }}>
          {formatTime(msg.created_at)}
        </div>
      </div>
    </div>
  );
}
