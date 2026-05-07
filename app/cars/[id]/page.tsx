"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getCarById, createBooking, Car } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import Link from "next/link";

export default function CarDetailPage() {
  const { id } = useParams();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [booking, setBooking] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const { isAuth } = useAuth();
  const router = useRouter();

  useEffect(() => {
    getCarById(Number(id)).then(r => { setCar(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  const days = startDate && endDate
    ? Math.max(0, Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / 86400000))
    : 0;

  const handleBook = async () => {
    if (!isAuth) { router.push("/login"); return; }
    if (!startDate || !endDate || days <= 0) { setError("Please select valid dates"); return; }
    setError(""); setBooking(true);
    try {
      await createBooking(Number(id), startDate, endDate);
      setSuccess(true);
    } catch (e: any) {
      const msg = e?.response?.data;
      setError(typeof msg === "string" ? msg : "Booking failed. Car may be unavailable.");
    } finally {
      setBooking(false);
    }
  };

  if (loading) return (
    <div style={{ paddingTop: "100px", textAlign: "center", color: "var(--text-muted)" }}>
      <div style={{ fontFamily: "DM Mono, monospace" }}>Loading...</div>
    </div>
  );

  if (!car) return (
    <div style={{ paddingTop: "100px", textAlign: "center" }}>
      <p style={{ color: "var(--text-muted)" }}>Vehicle not found</p>
      <Link href="/cars" style={{ color: "var(--gold)", textDecoration: "none", marginTop: "1rem", display: "inline-block" }}>← Back to Fleet</Link>
    </div>
  );

  return (
    <div style={{ paddingTop: "60px", minHeight: "100vh" }}>
      {/* Back link */}
      <div style={{ padding: "1.5rem 2rem", borderBottom: "1px solid var(--border)" }}>
        <Link href="/cars" style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px", letterSpacing: "0.05em" }}>
          ← Fleet
        </Link>
      </div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "3rem 2rem", display: "grid", gridTemplateColumns: "1fr 380px", gap: "3rem" }}>
        {/* Left col */}
        <div>
          {/* Image */}
          <div style={{ height: "420px", background: "var(--bg-card)", border: "1px solid var(--border)", overflow: "hidden", marginBottom: "2rem" }}>
            <img
              src={car.mainImage || "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80"}
              alt={car.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={e => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80"; }}
            />
          </div>

          {/* Info */}
          <div>
            <p style={{ color: "var(--text-muted)", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
              {car.brand}
            </p>
            <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "52px", fontWeight: 300, marginBottom: "1.5rem" }}>
              {car.name}
            </h1>

            <div style={{ display: "flex", gap: "2rem", marginBottom: "2rem", flexWrap: "wrap" }}>
              <Stat label="Daily Rate" value={`$${car.pricePerDay?.toFixed(0)}`} gold />
              <Stat label="Status" value={car.available ? "Available" : "Unavailable"} green={car.available} />
            </div>

            <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1.5rem" }}>
              <p style={{ color: "var(--text-muted)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
                About This Vehicle
              </p>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "15px" }}>
                {car.description || "A premium vehicle offering exceptional performance and comfort for your journey."}
              </p>
            </div>
          </div>
        </div>

        {/* Right col - Booking panel */}
        <div>
          <div style={{
            background: "var(--bg-card)", border: "1px solid var(--border)",
            padding: "2rem", position: "sticky", top: "80px"
          }}>
            <p style={{ color: "var(--gold)", fontFamily: "DM Mono, monospace", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
              ◆ Reserve This Vehicle
            </p>

            {success ? (
              <div style={{ textAlign: "center", padding: "2rem 0" }}>
                <div style={{ fontSize: "40px", marginBottom: "1rem" }}>✓</div>
                <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "24px", fontWeight: 300, marginBottom: "0.75rem", color: "var(--green)" }}>
                  Booking Confirmed
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "13px", marginBottom: "1.5rem" }}>
                  Your reservation has been placed successfully.
                </p>
                <Link href="/bookings" style={{
                  display: "block", background: "var(--gold)", color: "#0a0a0a",
                  padding: "12px", textDecoration: "none", textAlign: "center",
                  fontSize: "13px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase"
                }}>
                  View My Bookings
                </Link>
              </div>
            ) : (
              <>
                {error && (
                  <div style={{
                    background: "rgba(201,76,76,0.1)", border: "1px solid rgba(201,76,76,0.3)",
                    color: "#e87a7a", padding: "10px 14px", marginBottom: "1.25rem",
                    fontSize: "13px", borderRadius: "2px"
                  }}>{error}</div>
                )}

                <DateField label="Pick-up Date" value={startDate} onChange={setStartDate} min={new Date().toISOString().split("T")[0]} />
                <DateField label="Return Date" value={endDate} onChange={setEndDate} min={startDate || new Date().toISOString().split("T")[0]} style={{ marginTop: "1rem" }} />

                {days > 0 && (
                  <div style={{
                    marginTop: "1.5rem", padding: "1rem",
                    background: "var(--bg)", border: "1px solid var(--border)"
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                      <span style={{ color: "var(--text-secondary)", fontSize: "13px" }}>{days} day{days !== 1 ? "s" : ""} × ${car.pricePerDay?.toFixed(0)}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "8px", borderTop: "1px solid var(--border)" }}>
                      <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>Total</span>
                      <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "22px", color: "var(--gold)" }}>
                        ${(days * car.pricePerDay).toFixed(0)}
                      </span>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleBook}
                  disabled={booking}
                  style={{
                    width: "100%", marginTop: "1.5rem",
                    background: booking ? "var(--gold-dim)" : "var(--gold)",
                    color: "#0a0a0a", border: "none", padding: "14px",
                    fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em",
                    textTransform: "uppercase", cursor: booking ? "not-allowed" : "pointer",
                    fontFamily: "DM Sans, sans-serif", borderRadius: "2px"
                  }}
                >
                  {booking ? "Processing..." : isAuth ? "Reserve Now" : "Sign In to Book"}
                </button>

                <p style={{ color: "var(--text-muted)", fontSize: "11px", textAlign: "center", marginTop: "1rem" }}>
                  Free cancellation before payment
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, gold, green }: { label: string; value: string; gold?: boolean; green?: boolean }) {
  return (
    <div>
      <p style={{ color: "var(--text-muted)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "4px" }}>{label}</p>
      <p style={{
        fontFamily: "Cormorant Garamond, serif", fontSize: "26px", fontWeight: 300,
        color: gold ? "var(--gold)" : green ? "var(--green)" : "var(--text-primary)"
      }}>{value}</p>
    </div>
  );
}

function DateField({ label, value, onChange, min, style }: any) {
  return (
    <div style={style}>
      <label style={{ display: "block", color: "var(--text-muted)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "8px" }}>{label}</label>
      <input
        type="date" value={value} min={min}
        onChange={e => onChange(e.target.value)}
        style={{
          width: "100%", background: "var(--bg)",
          border: "1px solid var(--border)", color: "var(--text-primary)",
          padding: "10px 14px", fontSize: "14px",
          fontFamily: "DM Sans, sans-serif", borderRadius: "2px",
          outline: "none", colorScheme: "dark"
        }}
        onFocus={e => e.target.style.borderColor = "var(--gold)"}
        onBlur={e => e.target.style.borderColor = "var(--border)"}
      />
    </div>
  );
}
