import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuthStore } from "../../stores/authStore";
import { UI_TOKENS } from "../../constants/uiTokens";

export default function Register() {
  const navigate = useNavigate();
  const register = useAuthStore((s) => s.register);
  const [form, setForm] = useState({
    full_name: "",
    organization_name: "",
    job_role: "",
    job_role_custom: "",
    email: "",
    mobile_number: "",
    password: "",
    country: "India",
    consent_chats: true
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form);
      navigate("/ai/steve");
    } catch (err) {
      alert(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: UI_TOKENS.bg,
      padding: 20
    }}>
      <div style={{
        background: UI_TOKENS.surface,
        padding: 40,
        borderRadius: UI_TOKENS.radius,
        boxShadow: UI_TOKENS.cardShadow,
        maxWidth: 480,
        width: "100%"
      }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: `linear-gradient(135deg, ${UI_TOKENS.primary}, #4D7CFF)`,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontWeight: 700,
            fontSize: 20,
            marginBottom: 16
          }}>
            A
          </div>
          <h2 style={{ margin: 0, color: UI_TOKENS.textPrimary, fontSize: 24, fontWeight: 700 }}>Create Account</h2>
          <p style={{ margin: "8px 0 0", color: UI_TOKENS.muted, fontSize: 14 }}>Get started with AdzBasket AI</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>
          <input
            placeholder="Full name *"
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            required
            style={{
              padding: "12px 14px",
              borderRadius: 8,
              border: "1px solid #E6EDF3",
              fontSize: 14,
              outline: "none"
            }}
          />
          <input
            placeholder="Organization name *"
            value={form.organization_name}
            onChange={(e) => setForm({ ...form, organization_name: e.target.value })}
            required
            style={{
              padding: "12px 14px",
              borderRadius: 8,
              border: "1px solid #E6EDF3",
              fontSize: 14,
              outline: "none"
            }}
          />
          <input
            placeholder="Job role"
            value={form.job_role}
            onChange={(e) => setForm({ ...form, job_role: e.target.value })}
            style={{
              padding: "12px 14px",
              borderRadius: 8,
              border: "1px solid #E6EDF3",
              fontSize: 14,
              outline: "none"
            }}
          />
          <input
            placeholder="Email *"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            type="email"
            required
            style={{
              padding: "12px 14px",
              borderRadius: 8,
              border: "1px solid #E6EDF3",
              fontSize: 14,
              outline: "none"
            }}
          />
          <input
            placeholder="Mobile number"
            value={form.mobile_number}
            onChange={(e) => setForm({ ...form, mobile_number: e.target.value })}
            style={{
              padding: "12px 14px",
              borderRadius: 8,
              border: "1px solid #E6EDF3",
              fontSize: 14,
              outline: "none"
            }}
          />
          <input
            placeholder="Password *"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            type="password"
            required
            style={{
              padding: "12px 14px",
              borderRadius: 8,
              border: "1px solid #E6EDF3",
              fontSize: 14,
              outline: "none"
            }}
          />
          <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 14, color: UI_TOKENS.muted }}>
            <input
              type="checkbox"
              checked={form.consent_chats}
              onChange={(e)=> setForm({...form, consent_chats: e.target.checked })}
              style={{ width: 16, height: 16 }}
            />
            I consent to store my chat conversations
          </label>
          <button
            type="submit"
            disabled={loading}
            style={{
              background: `linear-gradient(90deg, ${UI_TOKENS.primary}, #4D7CFF)`,
              color: "white",
              padding: "12px 16px",
              borderRadius: 8,
              border: "none",
              fontSize: 15,
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
              transition: "all 0.2s"
            }}
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <div style={{ marginTop: 24, textAlign: "center", fontSize: 14, color: UI_TOKENS.muted }}>
          Already have an account? <Link to="/auth/login" style={{ color: UI_TOKENS.primary, textDecoration: "none", fontWeight: 600 }}>Sign in</Link>
        </div>
      </div>
    </div>
  );
}
