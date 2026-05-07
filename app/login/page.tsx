"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { login } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login: setToken } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const res = await login(form);
      setToken(res.data);
      router.push("/cars");
    } catch (err: any) {
      setError(err?.response?.data || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", paddingTop: "60px", padding: "80px 1rem 2rem"
    }}>
      <div style={{ width: "100%", maxWidth: "420px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p style={{ color: "var(--gold)", fontFamily: "DM Mono, monospace", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1rem" }}>
            ◆ Secure Access
          </p>
          <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "42px", fontWeight: 300 }}>
            Welcome Back
          </h1>
          <p style={{ color: "var(--text-secondary)", marginTop: "0.5rem", fontSize: "14px" }}>
            Sign in to manage your bookings
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{
          background: "var(--bg-card)", border: "1px solid var(--border)",
          padding: "2.5rem"
        }}>
          {error && (
            <div style={{
              background: "rgba(201,76,76,0.1)", border: "1px solid rgba(201,76,76,0.3)",
              color: "#e87a7a", padding: "12px 16px", marginBottom: "1.5rem",
              fontSize: "13px", borderRadius: "2px"
            }}>{error}</div>
          )}

          <Field
            label="Email Address"
            type="email"
            value={form.email}
            onChange={v => setForm(f => ({ ...f, email: v }))}
            placeholder="you@example.com"
          />
          <Field
            label="Password"
            type="password"
            value={form.password}
            onChange={v => setForm(f => ({ ...f, password: v }))}
            placeholder="••••••••"
            style={{ marginTop: "1.25rem" }}
          />

          <button type="submit" disabled={loading} style={{
            width: "100%", marginTop: "2rem",
            background: loading ? "var(--gold-dim)" : "var(--gold)",
            color: "#0a0a0a", border: "none", padding: "14px",
            fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em",
            textTransform: "uppercase", cursor: loading ? "not-allowed" : "pointer",
            fontFamily: "DM Sans, sans-serif", borderRadius: "2px",
            transition: "opacity 0.2s"
          }}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "1.5rem", color: "var(--text-muted)", fontSize: "13px" }}>
          No account?{" "}
          <Link href="/register" style={{ color: "var(--gold)", textDecoration: "none" }}>
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}

function Field({ label, type, value, onChange, placeholder, style }: any) {
  return (
    <div style={style}>
      <label style={{ display: "block", color: "var(--text-muted)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "8px" }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        required
        style={{
          width: "100%", background: "var(--bg)",
          border: "1px solid var(--border)", color: "var(--text-primary)",
          padding: "11px 14px", fontSize: "14px",
          fontFamily: "DM Sans, sans-serif", borderRadius: "2px",
          outline: "none", transition: "border-color 0.2s"
        }}
        onFocus={e => e.target.style.borderColor = "var(--gold)"}
        onBlur={e => e.target.style.borderColor = "var(--border)"}
      />
    </div>
  );
}
