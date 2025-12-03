import React, { useEffect, useState } from "react";
import { useSaraStore } from "../../../stores/saraStore";
import SaraBrandKitModal from "./SaraBrandKitModal";

export default function SaraBrandKit() {
  const { brandKits, loadBrandKits } = useSaraStore();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    loadBrandKits();
  }, [loadBrandKits]);

  return (
    <div>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16
      }}>
        <div style={{ fontWeight: 700, fontSize: 18, color: "#0F172A" }}>
          Brand Kit
        </div>
        <button
          onClick={() => setOpen(true)}
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            background: "#EEF2FF",
            border: "1px solid #C7D2FE",
            cursor: "pointer",
            fontWeight: 600,
            color: "#7C3AED",
            fontSize: 14
          }}
        >
          + Upload
        </button>
      </div>

      <div style={{ background: "#fff", padding: 16, borderRadius: 12, border: "1px solid #E6EDF3" }}>
        {brandKits.length === 0 && (
          <div style={{ color: "#64748B", textAlign: "center", padding: 20 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📦</div>
            <div style={{ fontWeight: 600, marginBottom: 8 }}>No brand kits yet</div>
            <div style={{ fontSize: 14 }}>Upload logos and assets to get started.</div>
          </div>
        )}

        {brandKits.map((kit) => (
          <div key={kit.id} style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 12, color: "#0F172A" }}>
              {kit.name || "Brand Kit"}
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
              gap: 10,
              marginBottom: 16
            }}>
              {(kit.metadata?.assets || []).map((url, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "#F8FAFC",
                    borderRadius: 10,
                    padding: 8,
                    border: "1px solid #E2E8F0"
                  }}
                >
                  <img
                    src={url}
                    alt={`asset-${idx}`}
                    style={{
                      width: "100%",
                      height: 80,
                      objectFit: "contain",
                      borderRadius: 6
                    }}
                  />
                </div>
              ))}
            </div>

            <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid #F1F5F9" }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 8, color: "#0F172A" }}>
                Detected Colors
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {(kit.metadata?.colors || ["#7C3AED", "#8B5CF6"]).map((c, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: c,
                      border: "2px solid #fff",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                    }}
                    title={c}
                  />
                ))}
              </div>
            </div>

            <div style={{ marginTop: 16 }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 8, color: "#0F172A" }}>
                Primary Logo
              </div>
              <div style={{
                width: 80,
                height: 80,
                background: "#fff",
                borderRadius: 10,
                border: "2px solid #E2E8F0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 8
              }}>
                {kit.metadata?.logo ? (
                  <img
                    src={kit.metadata.logo}
                    alt="logo"
                    style={{
                      maxWidth: "100%",
                      maxHeight: "100%",
                      objectFit: "contain"
                    }}
                  />
                ) : (
                  <div style={{ fontSize: 32 }}>🎨</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {open && <SaraBrandKitModal onClose={() => setOpen(false)} />}
    </div>
  );
}
