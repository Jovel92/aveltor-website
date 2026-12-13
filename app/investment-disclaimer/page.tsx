import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Investment Disclaimer | Aveltor Group", robots: { index: false, follow: false } };

export default function LegalPage() {
  return (
    <main style={{ background: "#eef4f8", color: "#0f2748", minHeight: "100vh", padding: "64px 24px" }}>
      <article style={{ maxWidth: 850, margin: "0 auto", lineHeight: 1.8 }}>
        <Link href="/" style={{ textDecoration: "underline" }}>← Back to Aveltor Group</Link>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, margin: "24px 0" }}>Investment Disclaimer</h1>
        <p><strong>Effective date:</strong> December 13, 2026</p>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Informational purpose</h2><p>Website content is general information, not an offer to sell or a solicitation to purchase securities or an invitation to enter into any binding investment agreement.</p></section>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Risk of loss</h2><p>Real estate investments involve risk, including loss of principal, illiquidity, financing costs, market changes, construction delays, cost overruns and unexpected expenses. Returns are not guaranteed.</p></section>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Illustrations and projections</h2><p>Illustrative properties are not current Aveltor Group projects or available offerings. Any estimates or projections are hypothetical, depend on assumptions and may differ materially from actual results.</p></section>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Independent review</h2><p>Nothing on this website constitutes individualized investment, legal or tax advice. Prospective investors should conduct independent due diligence and consult qualified advisers.</p></section>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Potential transactions</h2><p>Any actual investment opportunity must be evaluated using its specific written terms, risk disclosures and applicable legal requirements. Contacting Aveltor Group LLC does not create an investment commitment.</p></section>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Contact</h2><p>Questions about this disclaimer may be sent to <a href="mailto:connect@aveltorgroup.com">connect@aveltorgroup.com</a>.</p></section>
      </article>
    </main>
  );
}
