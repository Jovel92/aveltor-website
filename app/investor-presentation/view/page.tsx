import type { Metadata } from "next";

export const metadata: Metadata = { title: "View Investor Presentation | Aveltor Group", robots: { index: false, follow: true } };

export default function PresentationViewer() {
  return (
    <main style={{ minHeight: "100dvh", background: "#0b1220", color: "white", display: "flex", flexDirection: "column" }}>
      <div style={{ position: "sticky", top: 0, zIndex: 10, background: "#0b1220", padding: "12px 16px", paddingTop: "max(12px, env(safe-area-inset-top))", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", borderBottom: "1px solid #d4af37" }}>
        <a href="/investor-presentation" style={{ color: "#f5d78c", fontWeight: 700, textDecoration: "none", padding: "10px 0" }}>← Back to Presentation</a>
        <a href="/documents/aveltor-investor-presentation.pdf" download="aveltor-investor-presentation.pdf" style={{ color: "white", textDecoration: "underline", padding: "10px 0" }}>Download PDF</a>
      </div>
      <iframe title="Aveltor Group Investor Presentation" src="/documents/aveltor-investor-presentation.pdf" style={{ width: "100%", height: "calc(100dvh - 80px)", border: 0, background: "white" }} />
      <p style={{ padding: "12px 16px", textAlign: "center" }}>If your browser cannot display all pages, <a href="/documents/aveltor-investor-presentation.pdf" target="_blank" rel="noopener noreferrer" style={{ color: "#f5d78c" }}>open the original PDF in a separate tab</a> and return to this tab when finished.</p>
    </main>
  );
}
