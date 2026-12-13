import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy | Aveltor Group", robots: { index: false, follow: false } };

export default function LegalPage() {
  return (
    <main style={{ background: "#eef4f8", color: "#0f2748", minHeight: "100vh", padding: "64px 24px" }}>
      <article style={{ maxWidth: 850, margin: "0 auto", lineHeight: 1.8 }}>
        <Link href="/" style={{ textDecoration: "underline" }}>← Back to Aveltor Group</Link>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, margin: "24px 0" }}>Privacy Policy</h1>
        <p><strong>Effective date:</strong> December 13, 2026</p>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Scope</h2><p>This policy describes how Aveltor Group LLC handles information submitted through its website.</p></section>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Information collected</h2><p>Our contact form requests your name, email address, optional phone number and message. Please do not submit financial account details, identification numbers or other sensitive information.</p></section>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Use and service providers</h2><p>We use submitted information to respond to inquiries and communicate about potential business relationships. The website uses Resend to deliver contact inquiries to our company email. Hosting and email providers may process technical and delivery information in providing their services.</p></section>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Disclosure and retention</h2><p>Information may be disclosed when necessary to provide services, comply with legal obligations or protect legal rights. We retain submitted information only for as long as reasonably necessary to respond to inquiries, manage business relationships, comply with legal obligations, resolve disputes and protect our legal rights. Retention may vary according to the purpose and applicable requirements.</p></section>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Optional analytics and cookies</h2><p>With your permission, we use Google Analytics 4 to understand website visits, navigation and interactions. Google may process device, browser, approximate location and usage information and use analytics cookies. We do not intend to send contact form contents or other directly identifying information to Google Analytics. Analytics is optional and is not required to use our website. Your choice is stored locally in your browser. You can change or withdraw your permission through Cookie Preferences at any time. Withdrawal does not erase information previously collected. Google Analytics user-level and event-level data retention is configured for 14 months, without resetting the retention period on new activity. Aggregated reports may be retained longer. See <a href="https://policies.google.com/privacy" style={{ textDecoration: "underline" }}>Google’s Privacy Policy</a> for more information.</p></section>
        <section style={{ marginTop: 24 }}><h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Your requests</h2><p>To ask about access, correction or deletion of information you submitted, contact connect@aveltorgroup.com. Applicable legal rights and exceptions may vary.</p></section>
      </article>
    </main>
  );
}
