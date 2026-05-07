"use client";
import { useEffect, useState } from "react";
import { getMyBookings, cancelBooking, payBooking, Booking } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import Link from "next/link";

const STATUS_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  PENDING: { bg: "rgba(201,168,76,0.1)", border: "rgba(201,168,76,0.3)", text: "#c9a84c" },
  PAID: { bg: "rgba(76,175,114,0.1)", border: "rgba(76,175,114,0.3)", text: "#4caf72" },
  CANCELLED: { bg: "rgba(100,100,100,0.1)", border: "rgba(100,100,100,0.3)", text: "#666" },
};

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState<number | null>(null);
  const { isAuth } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuth) { router.push("/login"); return; }
    getMyBookings().then(r => { setBookings(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [isAuth]);

  const handleCancel = async (id: number) => {
    setActionId(id);
    try {
      const res = await cancelBooking(id);
      setBookings(bs => bs.map(b => b.id === id ? res.data : b));
    } catch (e: any) {
      alert(e?.response?.data || "Cancel failed");
    } finally { setActionId(null); }
  };

  const handlePay = async (id: number) => {
    setActionId(id);
    try {
      const res = await payBooking(id);
      setBookings(bs => bs.map(b => b.id === id ? res.data : b));
    } catch (e: any) {
      alert(e?.response?.data || "Payment failed");
    } finally { setActionId(null); }
  };

  return (
    <div style={{ paddingTop: "60px", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{
        borderBottom: "1px solid var(--border)", padding: "3rem 2rem 2.5rem",
        background: "linear-gradient(to bottom, var(--bg-card), var(--bg))"
      }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <p style={{ color: "var(--gold)", fontFamily: "DM Mono, monospace", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            ◆ Account
          </p>
          <h1 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "48px", fontWeight: 300 }}>
            My Reservations
          </h1>
        </div>
      </div>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "2.5rem 2rem" }}>
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--border)" }}>
            {[...Array(3)].map((_, i) => (
              <div key={i} style={{ height: "120px", background: "var(--bg-card)" }} className="skeleton" />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <div style={{ textAlign: "center", padding: "6rem 0" }}>
            <div style={{ fontSize: "48px", marginBottom: "1.5rem", color: "var(--text-muted)" }}>◎</div>
            <h2 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "28px", fontWeight: 300, marginBottom: "1rem", color: "var(--text-secondary)" }}>
              No reservations yet
            </h2>
            <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>Start by browsing our fleet</p>
            <Link href="/cars" style={{
              border: "1px solid var(--gold)", color: "var(--gold)",
              padding: "12px 32px", textDecoration: "none",
              fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase"
            }}>
              Browse Fleet
            </Link>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--border)" }}>
            {bookings.map(booking => {
              const statusStyle = STATUS_COLORS[booking.status] || STATUS_COLORS.PENDING;
              const days = Math.ceil((new Date(booking.endDate).getTime() - new Date(booking.startDate).getTime()) / 86400000);
              const isActing = actionId === booking.id;

              return (
                <div key={booking.id} style={{
                  background: "var(--bg-card)", padding: "1.75rem 2rem",
                  display: "grid", gridTemplateColumns: "1fr auto",
                  gap: "2rem", alignItems: "center"
                }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem", flexWrap: "wrap" }}>
                      <h3 style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "22px", fontWeight: 400 }}>
                        {booking.car?.brand} {booking.car?.name}
                      </h3>
                      <span style={{
                        background: statusStyle.bg, border: `1px solid ${statusStyle.border}`,
                        color: statusStyle.text, padding: "2px 10px", fontSize: "10px",
                        letterSpacing: "0.15em", textTransform: "uppercase",
                        fontFamily: "DM Mono, monospace"
                      }}>
                        {booking.status}
                      </span>
                    </div>

                    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
                      <InfoPill icon="◷" text={`${formatDate(booking.startDate)} → ${formatDate(booking.endDate)}`} />
                      <InfoPill icon="◈" text={`${days} day${days !== 1 ? "s" : ""}`} />
                      <InfoPill icon="$" text={`$${booking.totalPrice?.toFixed(0)} total`} gold />
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "flex-end" }}>
                    {booking.status === "PENDING" && (
                      <>
                        <ActionBtn
                          onClick={() => handlePay(booking.id)}
                          disabled={isActing}
                          variant="gold"
                        >
                          {isActing ? "..." : "Pay Now"}
                        </ActionBtn>
                        <ActionBtn
                          onClick={() => handleCancel(booking.id)}
                          disabled={isActing}
                          variant="ghost"
                        >
                          Cancel
                        </ActionBtn>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {bookings.length > 0 && (
          <div style={{ marginTop: "2rem", display: "flex", gap: "3rem", flexWrap: "wrap" }}>
            {[
              { label: "Total Reservations", val: bookings.length },
              { label: "Active", val: bookings.filter(b => b.status === "PENDING").length },
              { label: "Completed", val: bookings.filter(b => b.status === "PAID").length },
            ].map(({ label, val }) => (
              <div key={label}>
                <p style={{ color: "var(--text-muted)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase" }}>{label}</p>
                <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: "32px", fontWeight: 300, color: "var(--gold)" }}>{val}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function InfoPill({ icon, text, gold }: { icon: string; text: string; gold?: boolean }) {
  return (
    <span style={{ color: gold ? "var(--gold)" : "var(--text-secondary)", fontSize: "13px", display: "flex", alignItems: "center", gap: "6px" }}>
      <span style={{ color: "var(--text-muted)" }}>{icon}</span>
      {text}
    </span>
  );
}

function ActionBtn({ onClick, disabled, variant, children }: any) {
  const isGold = variant === "gold";
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: isGold ? "var(--gold)" : "transparent",
        border: isGold ? "none" : "1px solid var(--border)",
        color: isGold ? "#0a0a0a" : "var(--text-secondary)",
        padding: "8px 18px", fontSize: "12px",
        letterSpacing: "0.08em", textTransform: "uppercase",
        cursor: disabled ? "not-allowed" : "pointer",
        fontFamily: "DM Sans, sans-serif", fontWeight: isGold ? 600 : 400,
        opacity: disabled ? 0.5 : 1, borderRadius: "2px",
        transition: "all 0.2s"
      }}
    >
      {children}
    </button>
  );
}

function formatDate(dateStr: string) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
