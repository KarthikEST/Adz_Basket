import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuthStore } from "../../stores/authStore";
import { UI_TOKENS } from "../../constants/uiTokens";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form);
      navigate("/ai/steve");
    } catch (err) {
      alert(err.message || "Login failed");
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
        maxWidth: 420,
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
          <h2 style={{ margin: 0, color: UI_TOKENS.textPrimary, fontSize: 24, fontWeight: 700 }}>Welcome back</h2>
          <p style={{ margin: "8px 0 0", color: UI_TOKENS.muted, fontSize: 14 }}>Sign in to your AdzBasket account</p>
        </div>

        <form onSubmit={submit} style={{ display: "grid", gap: 16 }}>
          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            type="email"
            style={{
              padding: "12px 14px",
              borderRadius: 8,
              border: "1px solid #E6EDF3",
              fontSize: 14,
              outline: "none"
            }}
          />
          <input
            placeholder="Password"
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
          <button
            type="submit"
            disabled={loading}
            style={{
              background: UI_TOKENS.primary,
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
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div style={{ marginTop: 24, textAlign: "center", fontSize: 14, color: UI_TOKENS.muted }}>
          Don't have an account? <Link to="/auth/register" style={{ color: UI_TOKENS.primary, textDecoration: "none", fontWeight: 600 }}>Create one</Link>
        </div>
      </div>
    </div>
  );
}
