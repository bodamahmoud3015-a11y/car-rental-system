"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { register } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login: setToken } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const res = await register(form);
      setToken(res.data);
      router.push("/cars");
    } catch (err: any) {
      setError(err?.response?.data || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", padding: "80px 1rem 2rem"
    }}>
      <div style={{ width: "100%", maxWidth: "420px" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <p style={{ color: "var(--gold)", fontFamily: "DM Mono, monospace", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1rem" }}>
            ◆ New Member
          </p>
          <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "42px", fontWeight: 300 }}>
            Create Account
          </h1>
          <p style={{ color: "var(--text-secondary)", marginTop: "0.5rem", fontSize: "14px" }}>
            Join AutoElite today
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{
          background: "var(--bg-card)", border: "1px solid var(--border)", padding: "2.5rem"
        }}>
          {error && (
            <div style={{
              background: "rgba(201,76,76,0.1)", border: "1px solid rgba(201,76,76,0.3)",
              color: "#e87a7a", padding: "12px 16px", marginBottom: "1.5rem",
              fontSize: "13px", borderRadius: "2px"
            }}>{error}</div>
          )}

          <Field label="Full Name" type="text" value={form.name} onChange={(v: string) => setForm(f => ({ ...f, name: v }))} placeholder="John Doe" />
          <Field label="Email Address" type="email" value={form.email} onChange={(v: string) => setForm(f => ({ ...f, email: v }))} placeholder="you@example.com" style={{ marginTop: "1.25rem" }} />
          <Field label="Password" type="password" value={form.password} onChange={(v: string) => setForm(f => ({ ...f, password: v }))} placeholder="Min. 8 characters" style={{ marginTop: "1.25rem" }} />

          <button type="submit" disabled={loading} style={{
            width: "100%", marginTop: "2rem",
            background: loading ? "var(--gold-dim)" : "var(--gold)",
            color: "#0a0a0a", border: "none", padding: "14px",
            fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em",
            textTransform: "uppercase", cursor: loading ? "not-allowed" : "pointer",
            fontFamily: "DM Sans, sans-serif", borderRadius: "2px"
          }}>
            {loading ? "Creating..." : "Create Account"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "1.5rem", color: "var(--text-muted)", fontSize: "13px" }}>
          Already a member?{" "}
          <Link href="/login" style={{ color: "var(--gold)", textDecoration: "none" }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}

function Field({ label, type, value, onChange, placeholder, style }: any) {
  return (
    <div style={style}>
      <label style={{ display: "block", color: "var(--text-muted)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "8px" }}>{label}</label>
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder} required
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
