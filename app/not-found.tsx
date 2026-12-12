import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#0b1220", color: "#fff", padding: 24, textAlign: "center" }}>
      <div>
        <p style={{ color: "#d4af37", letterSpacing: 3 }}>AVELTOR GROUP · 404</p>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", margin: "20px 0" }}>Page not found</h1>
        <p style={{ marginBottom: 28 }}>The page you requested may have moved or is no longer available.</p>
        <Link href="/" style={{ display: "inline-block", padding: "14px 24px", borderRadius: 8, background: "#d4af37", color: "#0b1220", fontWeight: 700 }}>Return to Home</Link>
      </div>
    </main>
  );
}
