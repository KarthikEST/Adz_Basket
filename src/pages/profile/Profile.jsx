import React, { useEffect, useState } from "react";
import { useAuthStore } from "../../stores/authStore";
import { UI_TOKENS } from "../../constants/uiTokens";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    (async () => {
      const p = await useAuthStore.getState().getProfile();
      setProfile(p);
    })();
  }, []);

  if (!profile) return <div style={{ padding: 40, color: UI_TOKENS.muted }}>Loading profile...</div>;

  return (
    <div style={{ padding: 40, maxWidth: 800 }}>
      <div style={{
        background: UI_TOKENS.surface,
        padding: 32,
        borderRadius: UI_TOKENS.radius,
        boxShadow: UI_TOKENS.cardShadow
      }}>
        <div style={{ marginBottom: 32 }}>
          <div style={{
            width: 80,
            height: 80,
            borderRadius: 999,
            background: "#EEF2FF",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: UI_TOKENS.primary,
            fontWeight: 700,
            fontSize: 32,
            marginBottom: 16
          }}>
            {profile.full_name?.[0]?.toUpperCase() || "A"}
          </div>
          <h2 style={{ margin: 0, fontSize: 28, fontWeight: 700, color: UI_TOKENS.textPrimary }}>{profile.full_name}</h2>
          <p style={{ margin: "4px 0 0", color: UI_TOKENS.muted }}>{user?.email}</p>
        </div>

        <div style={{ display: "grid", gap: 20 }}>
          <div style={{ display: "grid", gap: 8 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: UI_TOKENS.muted, textTransform: "uppercase", letterSpacing: "0.5px" }}>Organization</div>
            <div style={{ fontSize: 15, color: UI_TOKENS.textPrimary }}>{profile.organization_name || "—"}</div>
          </div>

          <div style={{ display: "grid", gap: 8 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: UI_TOKENS.muted, textTransform: "uppercase", letterSpacing: "0.5px" }}>Job Role</div>
            <div style={{ fontSize: 15, color: UI_TOKENS.textPrimary }}>{profile.job_role || "—"}</div>
          </div>

          <div style={{ display: "grid", gap: 8 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: UI_TOKENS.muted, textTransform: "uppercase", letterSpacing: "0.5px" }}>Mobile</div>
            <div style={{ fontSize: 15, color: UI_TOKENS.textPrimary }}>{profile.mobile_number || "—"}</div>
          </div>

          <div style={{ display: "grid", gap: 8 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: UI_TOKENS.muted, textTransform: "uppercase", letterSpacing: "0.5px" }}>Country</div>
            <div style={{ fontSize: 15, color: UI_TOKENS.textPrimary }}>{profile.country || "—"}</div>
          </div>

          <div style={{ display: "grid", gap: 8 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: UI_TOKENS.muted, textTransform: "uppercase", letterSpacing: "0.5px" }}>Chat Consent</div>
            <div style={{ fontSize: 15, color: UI_TOKENS.textPrimary }}>{profile.consent_chats ? "✓ Enabled" : "✗ Disabled"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
