import React, { useEffect } from "react";
import { useSaraStore } from "../../../stores/saraStore";

export default function SaraGallery() {
  const { creatives, loadCreatives, reworkCreative } = useSaraStore();

  useEffect(() => {
    loadCreatives();
  }, [loadCreatives]);

  return (
    <div>
      <div style={{ fontWeight: 700, marginBottom: 16, fontSize: 18, color: "#0F172A" }}>
        Gallery
      </div>

      {creatives.length === 0 && (
        <div style={{
          background: "#fff",
          padding: 24,
          borderRadius: 12,
          border: "1px solid #E6EDF3",
          textAlign: "center"
        }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🖼️</div>
          <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8 }}>
            No creatives yet
          </div>
          <div style={{ color: "#64748B", fontSize: 14 }}>
            Generated images will appear here.
          </div>
        </div>
      )}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: 16
      }}>
        {creatives.map((cr) => (
          <div
            key={cr.id}
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: 12,
              border: "1px solid #E6EDF3",
              transition: "all 0.15s"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 4px 16px rgba(124,58,237,0.12)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <img
              src={cr.assets?.[0]}
              alt={cr.prompt}
              style={{
                width: "100%",
                height: 180,
                objectFit: "cover",
                borderRadius: 8,
                display: "block"
              }}
            />
            <div style={{
              marginTop: 10,
              fontWeight: 600,
              fontSize: 14,
              color: "#0F172A",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }}>
              {cr.prompt || "Generated Creative"}
            </div>
            <div style={{ fontSize: 11, color: "#94A3B8", marginTop: 4 }}>
              {new Date(cr.created_at).toLocaleString()}
            </div>

            <button
              onClick={() => reworkCreative(cr)}
              style={{
                marginTop: 10,
                width: "100%",
                padding: "8px 12px",
                borderRadius: 8,
                border: "1px solid #E6EDF3",
                background: "#F8F9FF",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 500,
                color: "#7C3AED",
                transition: "all 0.15s"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#EEF2FF";
                e.currentTarget.style.borderColor = "#C7D2FE";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#F8F9FF";
                e.currentTarget.style.borderColor = "#E6EDF3";
              }}
            >
              🔄 Rework Creative
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
