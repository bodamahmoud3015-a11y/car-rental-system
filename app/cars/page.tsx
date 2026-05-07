"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getCars, Car } from "@/lib/api";

const PLACEHOLDER_IMAGES = [
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
  "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80",
  "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80",
  "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80",
  "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&q=80",
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80",
];

export default function CarsPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getCars().then(r => { setCars(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = cars.filter(c =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.brand?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ paddingTop: "60px", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{
        borderBottom: "1px solid var(--border)",
        padding: "3rem 2rem 2.5rem",
        background: "linear-gradient(to bottom, var(--bg-card), var(--bg))"
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p style={{ color: "var(--gold)", fontFamily: "DM Mono, monospace", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            ◆ Available Now
          </p>
          <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "48px", fontWeight: 300, marginBottom: "1.5rem" }}>
            Our Fleet
          </h1>

          {/* Search */}
          <div style={{ position: "relative", maxWidth: "400px" }}>
            <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }}>
              ⌕
            </span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name or brand..."
              style={{
                width: "100%", background: "var(--bg-elevated)",
                border: "1px solid var(--border)", color: "var(--text-primary)",
                padding: "10px 14px 10px 36px", fontSize: "14px",
                fontFamily: "DM Sans, sans-serif", borderRadius: "2px",
                outline: "none"
              }}
            />
          </div>
        </div>
      </div>

      {/* Grid */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2.5rem 2rem" }}>
        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1px", background: "var(--border)" }}>
            {[...Array(6)].map((_, i) => (
              <div key={i} style={{ background: "var(--bg-card)", height: "380px" }} className="skeleton" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "6rem 0", color: "var(--text-muted)" }}>
            <div style={{ fontSize: "48px", marginBottom: "1rem" }}>◎</div>
            <p>No vehicles found</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1px", background: "var(--border)" }}>
            {filtered.map((car, i) => (
              <CarCard key={car.id} car={car} imgSrc={PLACEHOLDER_IMAGES[i % PLACEHOLDER_IMAGES.length]} />
            ))}
          </div>
        )}

        <p style={{ marginTop: "2rem", color: "var(--text-muted)", fontSize: "12px", fontFamily: "DM Mono, monospace" }}>
          {filtered.length} vehicle{filtered.length !== 1 ? "s" : ""} available
        </p>
      </div>
    </div>
  );
}

function CarCard({ car, imgSrc }: { car: Car; imgSrc: string }) {
  const [hover, setHover] = useState(false);

  return (
    <Link href={`/cars/${car.id}`} style={{ textDecoration: "none" }}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          background: hover ? "var(--bg-elevated)" : "var(--bg-card)",
          transition: "background 0.2s", cursor: "pointer", overflow: "hidden"
        }}
      >
        {/* Image */}
        <div style={{ position: "relative", height: "200px", overflow: "hidden", background: "var(--bg-elevated)" }}>
          <img
            src={car.mainImage || imgSrc}
            alt={car.name}
            style={{
              width: "100%", height: "100%", objectFit: "cover",
              transform: hover ? "scale(1.04)" : "scale(1)",
              transition: "transform 0.5s ease"
            }}
            onError={e => { (e.target as HTMLImageElement).src = imgSrc; }}
          />
          {car.available && (
            <span style={{
              position: "absolute", top: "12px", right: "12px",
              background: "rgba(76, 175, 114, 0.15)", border: "1px solid rgba(76,175,114,0.4)",
              color: "#4caf72", padding: "3px 10px", fontSize: "10px",
              letterSpacing: "0.1em", textTransform: "uppercase",
              fontFamily: "DM Mono, monospace"
            }}>Available</span>
          )}
        </div>

        {/* Info */}
        <div style={{ padding: "1.5rem" }}>
          <p style={{ color: "var(--text-muted)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "4px" }}>
            {car.brand}
          </p>
          <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "22px", fontWeight: 400, marginBottom: "0.75rem", color: "var(--text-primary)" }}>
            {car.name}
          </h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "13px", lineHeight: 1.6, marginBottom: "1.25rem", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {car.description}
          </p>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
            <div>
              <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "28px", fontWeight: 400, color: "var(--gold)" }}>
                ${car.pricePerDay?.toFixed(0)}
              </span>
              <span style={{ color: "var(--text-muted)", fontSize: "12px" }}> /day</span>
            </div>
            <span style={{ color: hover ? "var(--gold)" : "var(--text-muted)", fontSize: "12px", letterSpacing: "0.1em", transition: "color 0.2s" }}>
              View →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
