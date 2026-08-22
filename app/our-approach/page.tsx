import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Calculator,
  KeyRound,
  Hammer,
  LineChart,
  ShieldCheck,
} from "lucide-react";

export default function OurApproachPage() {
  const steps = [
    {
      icon: <Search size={24} />,
      number: "01",
      title: "Identify the Opportunity",
      text: "We begin by identifying properties and markets with strong fundamentals, clear improvement potential, and a strategy that aligns with our investment criteria.",
    },
    {
      icon: <Calculator size={24} />,
      number: "02",
      title: "Analyze the Numbers",
      text: "Comparable sales, renovation costs, financing, holding expenses, market conditions, and exit strategy are reviewed before moving forward.",
    },
    {
      icon: <KeyRound size={24} />,
      number: "03",
      title: "Acquire With Discipline",
      text: "We move forward only when the opportunity supports a disciplined investment thesis and provides sufficient room for execution and risk management.",
    },
    {
      icon: <Hammer size={24} />,
      number: "04",
      title: "Improve the Asset",
      text: "Renovation and property improvements are planned around functionality, durability, marketability, and disciplined control of the project scope and budget.",
    },
    {
      icon: <LineChart size={24} />,
      number: "05",
      title: "Execute the Strategy",
      text: "Each project is managed according to its intended strategy, whether repositioning for resale, preparing for rental ownership, or creating a structured investment opportunity.",
    },
    {
      icon: <ShieldCheck size={24} />,
      number: "06",
      title: "Create Long-Term Value",
      text: "Our objective is to create sustainable value through thoughtful execution, transparent partnerships, and decisions aligned with long-term business growth.",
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
            href="/#about"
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
            Back to About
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
            OUR APPROACH
          </p>

          <h1
            style={{
              maxWidth: "920px",
              margin: 0,
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              lineHeight: 1.08,
              fontWeight: 800,
            }}
          >
            Disciplined Decisions.
            <br />
            Thoughtful Execution.
          </h1>

          <p
            style={{
              maxWidth: "780px",
              marginTop: "28px",
              marginBottom: 0,
              color: "#d4deea",
              fontSize: "18px",
              lineHeight: 1.8,
            }}
          >
            Aveltor Group approaches real estate investment through a
            structured process designed to evaluate opportunities carefully,
            manage execution responsibly, and create sustainable long-term
            value.
          </p>
        </div>
      </section>

      {/* ================= PROCESS ================= */}

      <section
        style={{
          padding: "100px 24px",
          background: "#f5f7f9",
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
              maxWidth: "780px",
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
              HOW WE WORK
            </p>

            <h2
              style={{
                color: "#0f2748",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                lineHeight: 1.15,
                margin: 0,
              }}
            >
              From Opportunity to
              <br />
              Long-Term Value
            </h2>

            <p
              style={{
                color: "#536276",
                lineHeight: 1.8,
                marginTop: "20px",
                fontSize: "16px",
              }}
            >
              Our process is designed to keep investment decisions grounded in
              analysis, execution, and a clear understanding of the intended
              strategy for each property.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
            }}
          >
            {steps.map((step) => (
              <div
                key={step.number}
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(15,39,72,.08)",
                  borderRadius: "18px",
                  padding: "32px",
                  boxShadow: "0 16px 35px rgba(15,39,72,.07)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "24px",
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
                    }}
                  >
                    {step.icon}
                  </div>

                  <span
                    style={{
                      color: "rgba(15,39,72,.18)",
                      fontSize: "36px",
                      fontWeight: 800,
                    }}
                  >
                    {step.number}
                  </span>
                </div>

                <h3
                  style={{
                    color: "#102949",
                    fontSize: "21px",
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
                    lineHeight: 1.75,
                  }}
                >
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRINCIPLES ================= */}

      <section
        style={{
          padding: "95px 24px",
          background: "#ffffff",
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
              padding: "46px",
              borderRadius: "22px",
              background:
                "linear-gradient(135deg, #0f2748 0%, #0759aa 100%)",
              color: "#ffffff",
              boxShadow: "0 22px 50px rgba(15,39,72,.14)",
            }}
          >
            <p
              style={{
                color: "#d8b74a",
                fontSize: "12px",
                fontWeight: 800,
                letterSpacing: "2.4px",
                margin: "0 0 12px",
              }}
            >
              OUR PRINCIPLES
            </p>

            <h2
              style={{
                margin: "0 0 18px",
                fontSize: "clamp(1.9rem, 4vw, 2.8rem)",
              }}
            >
              Discipline, Transparency, and Long-Term Thinking
            </h2>

            <p
              style={{
                margin: 0,
                maxWidth: "900px",
                color: "#d4deea",
                lineHeight: 1.85,
                fontSize: "16px",
              }}
            >
              We believe strong real estate decisions require more than finding
              an attractive property. They require disciplined underwriting,
              responsible project execution, realistic expectations, and
              transparent communication with the people involved in each
              opportunity.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}

      <section
        style={{
          padding: "20px 24px 100px",
          background: "#ffffff",
        }}
      >
        <div
          style={{
            width: "min(92%, 850px)",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <p
            style={{
              color: "#b89238",
              fontSize: "12px",
              fontWeight: 800,
              letterSpacing: "2.4px",
              margin: "0 0 10px",
            }}
          >
            EXPLORE AVELTOR GROUP
          </p>

          <h2
            style={{
              color: "#0f2748",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              lineHeight: 1.2,
              margin: "0 0 16px",
            }}
          >
            Explore the Strategies
            <br />
            Behind Our Real Estate Work
          </h2>

          <p
            style={{
              color: "#536276",
              lineHeight: 1.8,
              margin: "0 auto 30px",
              maxWidth: "680px",
              fontSize: "16px",
            }}
          >
            Learn more about how Aveltor Group approaches Fix & Flip projects,
            rental properties, and investor partnerships.
          </p>

          <Link
            href="/#services"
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
            Explore Our Services
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}