import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms of Use | Aveltor Group", robots: { index: false, follow: false } };

export default function LegalPage() {
  return (
    <main style={{ background: "#eef4f8", color: "#0f2748", minHeight: "100vh", padding: "64px 24px" }}>
      <article style={{ maxWidth: 850, margin: "0 auto", lineHeight: 1.8 }}>
        <Link href="/" style={{ textDecoration: "underline" }}>← Back to Aveltor Group</Link>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, margin: "24px 0" }}>Terms of Use</h1>
        <p style={{ color: "#475569" }}>Draft for legal review — not effective.</p>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Website purpose</h2><p>This website provides general information about Aveltor Group LLC and its real estate business. It does not establish a partnership, advisory relationship or investment agreement.</p></section>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Acceptable use</h2><p>Do not misuse the website, submit unlawful or misleading content, interfere with its operation or attempt unauthorized access.</p></section>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Content</h2><p>Website materials are provided for informational purposes. Property images identified as illustrative do not represent current company projects or available offerings. Third-party materials remain subject to their respective owners’ rights.</p></section>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Availability and reliance</h2><p>Information may change and may contain errors. Visitors should independently verify material information before making decisions. To the extent permitted by applicable law, the website is provided as available without warranties regarding uninterrupted operation or accuracy.</p></section>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Contact</h2><p>Questions about these terms may be sent to connect@aveltorgroup.com.</p></section>
      </article>
    </main>
  );
}
