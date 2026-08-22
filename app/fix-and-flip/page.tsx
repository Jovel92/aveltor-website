import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Calculator,
  Hammer,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

export default function FixAndFlipPage() {
  const steps = [
    {
      icon: <Search size={24} />,
      title: "Identify the Opportunity",
      text: "We look for properties with strong fundamentals, attractive locations, and clear potential for improvement and value creation.",
    },
    {
      icon: <Calculator size={24} />,
      title: "Analyze the Numbers",
      text: "Each opportunity is evaluated using comparable sales, renovation estimates, projected costs, market conditions, and a disciplined exit strategy.",
    },
    {
      icon: <Hammer size={24} />,
      title: "Renovate With Purpose",
      text: "Renovation decisions are focused on improving functionality, presentation, and marketability while maintaining disciplined control of the project budget.",
    },
    {
      icon: <TrendingUp size={24} />,
      title: "Reposition for Value",
      text: "The objective is to transform the property into a competitive product positioned for the local market and designed to support long-term value creation.",
    },
  ];

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#eef4f8",
      }}
    >
      {/* ================= HERO ================= */}

      <section
        style={{
          minHeight: "100vh",
          padding: "70px 24px",
          color: "#ffffff",
          background:
            "linear-gradient(135deg, #071a33 0%, #0b315f 48%, #0759aa 100%)",
          display: "flex",
          alignItems: "center",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "min(92%, 1180px)",
            margin: "0 auto",
          }}
        >
          <Link
            href="/#services"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "#d8b74a",
              textDecoration: "none",
              fontWeight: 700,
              marginBottom: "35px",
            }}
          >
            <ArrowLeft size={18} />
            Back to Services
          </Link>

          <p
            style={{
              color: "#d8b74a",
              fontSize: "13px",
              fontWeight: 800,
              letterSpacing: "2.5px",
              marginBottom: "15px",
            }}
          >
            FIX & FLIP
          </p>

          <h1
            style={{
              maxWidth: "850px",
              margin: 0,
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              lineHeight: 1.08,
              fontWeight: 800,
            }}
          >
            Transforming Properties.
            <br />
            Creating Long-Term Value.
          </h1>

          <p
            style={{
              maxWidth: "760px",
              marginTop: "28px",
              marginBottom: 0,
              color: "#d4deea",
              fontSize: "18px",
              lineHeight: 1.8,
            }}
          >
            Aveltor Group approaches Fix & Flip opportunities with disciplined
            analysis, thoughtful renovation planning, and a clear strategy
            focused on improving properties and creating sustainable value.
          </p>
        </div>
      </section>

      {/* ================= OUR APPROACH ================= */}

      <section
        style={{
          minHeight: "100vh",
          padding: "100px 24px",
          background: "#f5f7f9",
          display: "flex",
          alignItems: "center",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "min(92%, 1180px)",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              maxWidth: "760px",
              marginBottom: "55px",
            }}
          >
            <p
              style={{
                color: "#b89238",
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "2.4px",
                margin: "0 0 12px",
              }}
            >
              OUR APPROACH
            </p>

            <h2
              style={{
                color: "#0f2748",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                lineHeight: 1.15,
                margin: 0,
              }}
            >
              A Disciplined Process From
              <br />
              Acquisition to Exit
            </h2>

            <p
              style={{
                color: "#536276",
                lineHeight: 1.8,
                marginTop: "20px",
                fontSize: "16px",
              }}
            >
              Every project begins with the numbers and ends with execution.
              Our process is designed to evaluate risk, control renovation
              decisions, and position each property for the local market.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "24px",
            }}
          >
            {steps.map((step, index) => (
              <div
                key={step.title}
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(15,39,72,.08)",
                  borderRadius: "18px",
                  padding: "30px",
                  boxShadow: "0 16px 35px rgba(15,39,72,.07)",
                }}
              >
                <div
                  style={{
                    width: "50px",
                    height: "50px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "13px",
                    background: "rgba(200,163,77,.12)",
                    color: "#b89238",
                    marginBottom: "22px",
                  }}
                >
                  {step.icon}
                </div>

                <span
                  style={{
                    display: "block",
                    color: "#b89238",
                    fontSize: "12px",
                    fontWeight: 800,
                    letterSpacing: "1.5px",
                    marginBottom: "8px",
                  }}
                >
                  0{index + 1}
                </span>

                <h3
                  style={{
                    color: "#102949",
                    fontSize: "20px",
                    margin: "0 0 12px",
                  }}
                >
                  {step.title}
                </h3>

                <p
                  style={{
                    margin: 0,
                    color: "#536276",
                    fontSize: "14px",
                    lineHeight: 1.7,
                  }}
                >
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= DISCIPLINE + INVESTOR CTA ================= */}

      <section
        style={{
          minHeight: "100vh",
          padding: "40px 24px",
          background: "#ffffff",
          display: "flex",
          alignItems: "center",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "min(92%, 1180px)",
            margin: "0 auto",
          }}
        >
          {/* DISCIPLINE */}

          <div
            style={{
              padding: "42px",
              borderRadius: "22px",
              background:
                "linear-gradient(135deg, #0f2748 0%, #0759aa 100%)",
              color: "#ffffff",
              display: "grid",
              gridTemplateColumns: "auto 1fr",
              gap: "28px",
              alignItems: "start",
              boxShadow: "0 22px 50px rgba(15,39,72,.14)",
            }}
          >
            <div
              style={{
                width: "58px",
                height: "58px",
                borderRadius: "14px",
                background: "rgba(216,183,74,.14)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#d8b74a",
              }}
            >
              <ShieldCheck size={28} />
            </div>

            <div>
              <p
                style={{
                  color: "#d8b74a",
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  margin: "0 0 10px",
                }}
              >
                RISK & EXECUTION
              </p>

              <h2
                style={{
                  margin: "0 0 15px",
                  fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                }}
              >
                Discipline Before Renovation
              </h2>

              <p
                style={{
                  margin: 0,
                  color: "#d4deea",
                  lineHeight: 1.8,
                  maxWidth: "850px",
                  fontSize: "16px",
                }}
              >
                A successful renovation begins before construction starts.
                Acquisition price, project scope, renovation budget, holding
                costs, market conditions, and exit strategy must all work
                together before a project moves forward.
              </p>
            </div>
          </div>

          {/* INVESTOR CTA */}

          <div
            style={{
              maxWidth: "850px",
              margin: "70px auto 0",
              textAlign: "center",
            }}
          >
            <p
              style={{
                color: "#b89238",
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "2.4px",
                margin: "0 0 12px",
              }}
            >
              INVEST WITH AVELTOR GROUP
            </p>

            <h2
              style={{
                color: "#0f2748",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                lineHeight: 1.2,
                margin: "0 0 18px",
              }}
            >
              Have a Real Estate Opportunity
              <br />
              You&apos;d Like to Discuss?
            </h2>

            <p
              style={{
                color: "#536276",
                lineHeight: 1.7,
                margin: "0 auto 34px",
                maxWidth: "700px",
                fontSize: "16px",
              }}
            >
              Connect with Aveltor Group to discuss potential real estate opportunities,
              properties, or strategic collaboration in South Florida.
            </p>

            <Link
              href="/#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                padding: "15px 26px",
                borderRadius: "10px",
                background: "#c8a34d",
                color: "#071a33",
                fontWeight: 800,
                textDecoration: "none",
                boxShadow: "0 10px 25px rgba(200,163,77,.22)",
              }}
            >
              Discuss a Property Opportunity
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}