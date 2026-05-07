"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Hero */}
      <section style={{
        position: "relative", minHeight: "100vh",
        display: "flex", alignItems: "center", justifyContent: "center",
        overflow: "hidden", paddingTop: "60px"
      }}>
        {/* Background grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `
            linear-gradient(rgba(201,168,76,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201,168,76,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          opacity: 0.8
        }} />

        {/* Radial glow */}
        <div style={{
          position: "absolute", top: "40%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px", height: "600px",
          background: "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />

        <div style={{
          position: "relative", textAlign: "center", padding: "0 2rem",
          maxWidth: "900px",
          opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(30px)",
          transition: "all 0.8s ease"
        }}>
          <p style={{
            color: "var(--gold)", fontFamily: "DM Mono, monospace",
            fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase",
            marginBottom: "2rem"
          }}>
            ◆ Premium Fleet Experience
          </p>

          <h1 style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(52px, 8vw, 96px)",
            fontWeight: 300, lineHeight: 1.05,
            color: "var(--text-primary)", marginBottom: "2rem",
            letterSpacing: "-0.01em"
          }}>
            Drive the<br />
            <span style={{ color: "var(--gold)", fontStyle: "italic" }}>Extraordinary</span>
          </h1>

          <p style={{
            color: "var(--text-secondary)", fontSize: "16px",
            maxWidth: "480px", margin: "0 auto 3rem",
            fontWeight: 300, lineHeight: 1.8
          }}>
            Curated luxury and performance vehicles available for seamless booking. 
            Every journey, reimagined.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/cars" style={{
              background: "var(--gold)", color: "#0a0a0a",
              padding: "14px 36px", textDecoration: "none",
              fontWeight: 600, fontSize: "13px", letterSpacing: "0.1em",
              textTransform: "uppercase", borderRadius: "2px",
              transition: "opacity 0.2s"
            }}>
              Browse Fleet
            </Link>
            <Link href="/register" style={{
              border: "1px solid var(--border)", color: "var(--text-secondary)",
              padding: "14px 36px", textDecoration: "none",
              fontSize: "13px", letterSpacing: "0.1em",
              textTransform: "uppercase", borderRadius: "2px",
              transition: "all 0.2s"
            }}>
              Create Account
            </Link>
          </div>
        </div>

        {/* Bottom fade */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "200px",
          background: "linear-gradient(transparent, var(--bg))"
        }} />
      </section>

      {/* Stats bar */}
      <section style={{
        borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)",
        padding: "3rem 2rem",
        display: "flex", justifyContent: "center", gap: "6rem",
        flexWrap: "wrap"
      }}>
        {[
          { num: "200+", label: "Vehicles" },
          { num: "50+", label: "Brands" },
          { num: "24/7", label: "Support" },
          { num: "99%", label: "Satisfaction" },
        ].map(({ num, label }) => (
          <div key={label} style={{ textAlign: "center" }}>
            <div style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "42px", fontWeight: 300, color: "var(--gold)"
            }}>{num}</div>
            <div style={{ color: "var(--text-muted)", fontSize: "12px", letterSpacing: "0.15em", textTransform: "uppercase" }}>{label}</div>
          </div>
        ))}
      </section>

      {/* Features */}
      <section style={{ padding: "6rem 2rem", maxWidth: "1100px", margin: "0 auto", width: "100%" }}>
        <h2 style={{
          fontFamily: "Cormorant Garamond, serif", fontSize: "42px",
          fontWeight: 300, textAlign: "center", marginBottom: "4rem",
          color: "var(--text-primary)"
        }}>
          The <span style={{ color: "var(--gold)", fontStyle: "italic" }}>AutoElite</span> Difference
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1px", background: "var(--border)" }}>
          {[
            { icon: "⬡", title: "Instant Booking", desc: "Reserve any vehicle in seconds. Real-time availability, no waiting, no calls." },
            { icon: "◈", title: "Zero Surprises", desc: "Transparent pricing. What you see is exactly what you pay. No hidden fees." },
            { icon: "◎", title: "Flexible Scheduling", desc: "Pick your dates, modify anytime. Cancel with ease if plans change." },
          ].map(({ icon, title, desc }) => (
            <div key={title} style={{
              background: "var(--bg-card)", padding: "3rem 2.5rem",
              transition: "background 0.2s"
            }}>
              <div style={{ color: "var(--gold)", fontSize: "28px", marginBottom: "1.5rem" }}>{icon}</div>
              <h3 style={{
                fontFamily: "Cormorant Garamond, serif", fontSize: "22px",
                fontWeight: 400, marginBottom: "1rem", color: "var(--text-primary)"
              }}>{title}</h3>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, fontSize: "14px" }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        textAlign: "center", padding: "6rem 2rem",
        borderTop: "1px solid var(--border)"
      }}>
        <p style={{ color: "var(--gold)", fontFamily: "DM Mono, monospace", fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
          Ready to drive?
        </p>
        <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "52px", fontWeight: 300, marginBottom: "2.5rem" }}>
          Your journey starts here.
        </h2>
        <Link href="/cars" style={{
          background: "transparent", border: "1px solid var(--gold)",
          color: "var(--gold)", padding: "14px 48px",
          textDecoration: "none", fontSize: "13px",
          letterSpacing: "0.1em", textTransform: "uppercase",
          transition: "all 0.2s", display: "inline-block"
        }}>
          Explore Fleet
        </Link>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid var(--border)",
        padding: "2rem", textAlign: "center",
        color: "var(--text-muted)", fontSize: "12px"
      }}>
        © 2025 AutoElite. All rights reserved.
      </footer>
    </div>
  );
}
