import React from "react";
import { formatTime } from "../../../utils/time";

export default function SaraImageBubble({ msg }) {
  const url = msg.content?.image;
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{
        background: "#fff",
        padding: 12,
        borderRadius: 14,
        border: "1px solid #E5EAF1",
        maxWidth: 380,
        boxShadow: "0 2px 12px rgba(15,23,42,0.06)"
      }}>
        <img
          src={url}
          alt="creative"
          style={{
            width: "100%",
            borderRadius: 10,
            display: "block"
          }}
        />
        <div style={{
          fontSize: 11,
          color: "#94A3B8",
          marginTop: 8,
          display: "flex",
          alignItems: "center",
          gap: 6
        }}>
          <span>✨</span>
          <span>Generated {formatTime(msg.created_at)}</span>
        </div>
      </div>
    </div>
  );
}
