import type { Metadata } from "next";

export const metadata: Metadata = { title: "Investor Presentation | Aveltor Group", description: "Explore Aveltor Group’s South Florida real estate investment strategy.", alternates: { canonical: "/investor-presentation" } };

export default function InvestorPresentationPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0b1220",
        color: "white",
        padding: "40px 20px",
      }}
    >
      <style>{`
        .presentation-desktop {
          display: block;
        }

        .presentation-mobile {
          display: none;
        }

        @media (max-width: 768px) {
          .presentation-desktop {
            display: none;
          }

          .presentation-mobile {
            display: block;
          }
        }
      `}</style>

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "30px",
          }}
        >
          <p
            style={{
              color: "#d4af37",
              letterSpacing: "0.18em",
              fontWeight: 600,
              marginBottom: "12px",
            }}
          >
            AVELTOR GROUP
          </p>

          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              marginBottom: "16px",
            }}
          >
            Investor Presentation
          </h1>

          <p
            style={{
              maxWidth: "760px",
              margin: "0 auto",
              lineHeight: 1.7,
              color: "#cbd5e1",
            }}
          >
            Review Aveltor Group&apos;s real estate investment strategy,
            structure, and opportunities across South Florida.
          </p>
        </div>

        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <a href="/documents/aveltor-investor-presentation.pdf"
            download="aveltor-investor-presentation.pdf"
            style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", background: "#d4af37", color: "#0b1220", padding: "14px 24px", borderRadius: "10px", fontWeight: 700, textDecoration: "none", maxWidth: "100%", boxSizing: "border-box" }}>
            Download Investor Presentation (PDF) ↓
          </a>
        </div>

        {/* DESKTOP PRESENTATION */}
        <div className="presentation-desktop">
          <div
            style={{
              background: "#ffffff",
              borderRadius: "14px",
              overflow: "hidden",
              boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
            }}
          >
            <iframe
              src="/documents/aveltor-investor-presentation.pdf"
              title="Aveltor Group Investor Presentation"
              loading="lazy"
              style={{
                width: "100%",
                height: "85vh",
                border: "none",
              }}
            />
          </div>
        </div>

        {/* MOBILE PRESENTATION */}
        <div className="presentation-mobile">
          <a href="/" style={{ display: "inline-block", color: "#f5d78c", fontWeight: 700, marginBottom: "20px", textDecoration: "none" }}>← Back to Website</a>
          <div
            style={{
              background: "#111827",
              border: "1px solid rgba(212, 175, 55, 0.25)",
              borderRadius: "16px",
              padding: "32px 20px",
              textAlign: "center",
              boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
            }}
          >
            <p
              style={{
                color: "#d4af37",
                fontWeight: 700,
                letterSpacing: "0.12em",
                fontSize: "13px",
                marginBottom: "12px",
              }}
            >
              INVESTOR PRESENTATION
            </p>

            <h2
              style={{
                fontSize: "1.7rem",
                marginBottom: "14px",
              }}
            >
              View Our Full Presentation
            </h2>

            <p
              style={{
                color: "#cbd5e1",
                lineHeight: 1.7,
                marginBottom: "24px",
              }}
            >
              Open the complete Aveltor Group investor presentation optimized
              for your mobile device.
            </p>

            <a
              href="/documents/aveltor-investor-presentation.pdf"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                maxWidth: "320px",
                background: "#d4af37",
                color: "#0b1220",
                padding: "15px 24px",
                borderRadius: "10px",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              View Full Presentation →
            </a>
          </div>
        </div>

        {/* INVESTOR CTA */}
        <div
          style={{
            marginTop: "40px",
            padding: "42px 24px",
            background: "#111827",
            border: "1px solid rgba(212, 175, 55, 0.25)",
            borderRadius: "16px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              color: "#d4af37",
              letterSpacing: "0.18em",
              fontWeight: 600,
              fontSize: "13px",
              marginBottom: "12px",
            }}
          >
            LET&apos;S CONNECT
          </p>

          <h2
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
              marginBottom: "14px",
            }}
          >
            Interested in Partnering With Aveltor Group?
          </h2>

          <p
            style={{
              maxWidth: "700px",
              margin: "0 auto 26px",
              lineHeight: 1.7,
              color: "#cbd5e1",
            }}
          >
            If you would like to discuss future real estate investment
            opportunities, connect with our team.
          </p>

          <a
            href="/#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#d4af37",
              color: "#0b1220",
              padding: "14px 26px",
              borderRadius: "10px",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Contact Aveltor Group →
          </a>
        </div>
      </div>
    </main>
  );
}