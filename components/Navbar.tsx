"use client";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const { isAuth, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(10,10,10,0.92)", backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--border)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 2rem", height: "60px"
    }}>
      {/* Logo */}
      <Link href="/" style={{ textDecoration: "none" }}>
        <span style={{
          fontFamily: "Cormorant Garamond, serif",
          fontSize: "22px", fontWeight: 300,
          color: "var(--text-primary)", letterSpacing: "0.1em"
        }}>
          AUTO<span style={{ color: "var(--gold)" }}>ELITE</span>
        </span>
      </Link>

      {/* Nav links */}
      <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
        <NavLink href="/cars" active={pathname === "/cars"}>Fleet</NavLink>
        {isAuth && <NavLink href="/bookings" active={pathname === "/bookings"}>My Bookings</NavLink>}
      </div>

      {/* Auth actions */}
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        {isAuth ? (
          <button onClick={handleLogout} style={{
            background: "transparent", border: "1px solid var(--border)",
            color: "var(--text-secondary)", padding: "6px 16px",
            cursor: "pointer", fontSize: "13px",
            transition: "all 0.2s", borderRadius: "2px",
            fontFamily: "DM Sans, sans-serif"
          }}
          onMouseOver={e => { (e.target as HTMLElement).style.borderColor = "var(--gold)"; (e.target as HTMLElement).style.color = "var(--gold)"; }}
          onMouseOut={e => { (e.target as HTMLElement).style.borderColor = "var(--border)"; (e.target as HTMLElement).style.color = "var(--text-secondary)"; }}>
            Sign Out
          </button>
        ) : (
          <>
            <Link href="/login" style={{
              color: "var(--text-secondary)", textDecoration: "none",
              fontSize: "13px", transition: "color 0.2s"
            }}>Sign In</Link>
            <Link href="/register" style={{
              background: "var(--gold)", color: "#0a0a0a",
              padding: "7px 18px", textDecoration: "none",
              fontSize: "13px", fontWeight: 500, borderRadius: "2px",
              transition: "opacity 0.2s"
            }}>Join</Link>
          </>
        )}
      </div>
    </nav>
  );
}

function NavLink({ href, children, active }: { href: string; children: React.ReactNode; active: boolean }) {
  return (
    <Link href={href} style={{
      color: active ? "var(--gold)" : "var(--text-secondary)",
      textDecoration: "none", fontSize: "13px",
      letterSpacing: "0.08em", textTransform: "uppercase",
      transition: "color 0.2s",
      borderBottom: active ? "1px solid var(--gold)" : "1px solid transparent",
      paddingBottom: "2px"
    }}>
      {children}
    </Link>
  );
}
