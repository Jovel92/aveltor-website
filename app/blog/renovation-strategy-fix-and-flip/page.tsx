import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ClipboardList,
  DollarSign,
  Hammer,
  Users,
  ShieldCheck,
} from "lucide-react";

export default function RenovationStrategyArticle() {
  const factors = [
    {
      icon: <ClipboardList size={22} />,
      title: "Clear Scope of Work",
      text: "A renovation should begin with a defined scope that identifies what needs to be repaired, replaced, improved, or left unchanged.",
    },
    {
      icon: <DollarSign size={22} />,
      title: "Budget Control",
      text: "Material costs, labor, permits, contingencies, and change orders should be tracked carefully so the project remains aligned with the investment plan.",
    },
    {
      icon: <Hammer size={22} />,
      title: "Value-Focused Improvements",
      text: "Renovation decisions should improve functionality, durability, and market appeal rather than simply adding cost without supporting value.",
    },
    {
      icon: <Users size={22} />,
      title: "Contractor Coordination",
      text: "Clear expectations, scheduling, quality control, and communication with contractors are essential to keeping a project moving efficiently.",
    },
  ];

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f5f7f9",
      }}
    >
      {/* =========================================================
          SECTION 1 — HERO
      ========================================================= */}

      <section
        style={{
          minHeight: "100vh",
          padding: "60px 24px",
          background:
            "linear-gradient(135deg, #071a33 0%, #0b315f 48%, #0759aa 100%)",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "min(92%, 980px)",
            margin: "0 auto",
          }}
        >
          <Link
            href="/#blog"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "#d8b74a",
              textDecoration: "none",
              fontWeight: 700,
              marginBottom: "32px",
            }}
          >
            <ArrowLeft size={18} />
            Back to Insights
          </Link>

          <p
            style={{
              color: "#d8b74a",
              fontSize: "12px",
              fontWeight: 800,
              letterSpacing: "2.4px",
              margin: "0 0 14px",
            }}
          >
            RENOVATION
          </p>

          <h1
            style={{
              margin: 0,
              maxWidth: "900px",
              fontSize: "clamp(2.5rem, 6vw, 4.4rem)",
              lineHeight: 1.08,
              fontWeight: 800,
            }}
          >
            Why Renovation Strategy Matters in Fix & Flip Investing
          </h1>

          <p
            style={{
              marginTop: "28px",
              marginBottom: 0,
              maxWidth: "760px",
              color: "#d4deea",
              fontSize: "18px",
              lineHeight: 1.8,
            }}
          >
            Successful renovation is not about making a property look
            expensive. It is about making disciplined improvements that support
            the investment strategy and the expectations of the local market.
          </p>
        </div>
      </section>

      {/* =========================================================
          SECTION 2 — STRATEGY + FACTORS
      ========================================================= */}

      <section
        style={{
          minHeight: "100vh",
          padding: "48px 24px",
          background: "#f5f7f9",
          display: "flex",
          alignItems: "center",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "min(92%, 1050px)",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              maxWidth: "820px",
              margin: "0 auto 35px",
            }}
          >
            <p
              style={{
                color: "#536276",
                fontSize: "15px",
                lineHeight: 1.75,
                margin: "0 0 16px",
              }}
            >
              In a Fix & Flip project, renovation has a direct impact on cost,
              timeline, marketability, and potential profitability. Poor
              planning can quickly turn a promising opportunity into a difficult
              project.
            </p>

            <p
              style={{
                color: "#536276",
                fontSize: "15px",
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              At Aveltor Group, renovation decisions are evaluated as part of
              the overall investment plan. The objective is to understand what
              the property needs, what the market expects, and which
              improvements can support the strongest outcome.
            </p>

            <h2
              style={{
                color: "#0f2748",
                fontSize: "clamp(1.9rem, 3.5vw, 2.6rem)",
                margin: "32px 0 14px",
              }}
            >
              Renovation Begins With a Plan
            </h2>

            <p
              style={{
                color: "#536276",
                fontSize: "15px",
                lineHeight: 1.75,
                margin: "0 0 14px",
              }}
            >
              Before construction begins, the project should have a clear scope,
              realistic budget, and an understanding of how each major decision
              affects the final product.
            </p>

            <p
              style={{
                color: "#536276",
                fontSize: "15px",
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              This creates a stronger framework for controlling expenses,
              coordinating contractors, managing timing, and avoiding
              unnecessary work.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: "18px",
            }}
          >
            {factors.map((factor) => (
              <div
                key={factor.title}
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(15,39,72,.08)",
                  borderRadius: "16px",
                  padding: "22px",
                  boxShadow: "0 12px 26px rgba(15,39,72,.06)",
                }}
              >
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(200,163,77,.12)",
                    color: "#b89238",
                    marginBottom: "16px",
                  }}
                >
                  {factor.icon}
                </div>

                <h3
                  style={{
                    color: "#102949",
                    margin: "0 0 8px",
                    fontSize: "17px",
                  }}
                >
                  {factor.title}
                </h3>

                <p
                  style={{
                    color: "#536276",
                    fontSize: "13px",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {factor.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 3 — EXECUTION + CONCLUSION
      ========================================================= */}

      <section
        style={{
          minHeight: "100vh",
          padding: "55px 24px",
          background: "#ffffff",
          display: "flex",
          alignItems: "center",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "min(92%, 980px)",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              padding: "38px",
              borderRadius: "20px",
              background:
                "linear-gradient(135deg, #0f2748 0%, #0759aa 100%)",
              color: "#ffffff",
              display: "grid",
              gridTemplateColumns: "auto 1fr",
              gap: "24px",
              alignItems: "start",
              boxShadow: "0 18px 40px rgba(15,39,72,.12)",
            }}
          >
            <div
              style={{
                width: "54px",
                height: "54px",
                borderRadius: "14px",
                background: "rgba(216,183,74,.14)",
                color: "#d8b74a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ShieldCheck size={27} />
            </div>

            <div>
              <p
                style={{
                  color: "#d8b74a",
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  margin: "0 0 8px",
                }}
              >
                PROJECT EXECUTION
              </p>

              <h2
                style={{
                  margin: "0 0 12px",
                  fontSize: "clamp(1.7rem, 3vw, 2.3rem)",
                }}
              >
                Execution Protects the Investment Plan
              </h2>

              <p
                style={{
                  margin: 0,
                  color: "#d4deea",
                  lineHeight: 1.75,
                  fontSize: "15px",
                }}
              >
                A strong renovation plan only creates value when it is executed
                responsibly. Budget discipline, quality control, scheduling,
                communication, and timely decisions all influence the outcome
                of the project.
              </p>
            </div>
          </div>

          <div
            style={{
              maxWidth: "800px",
              margin: "65px auto 0",
            }}
          >
            <h2
              style={{
                color: "#0f2748",
                fontSize: "clamp(2rem, 4vw, 2.8rem)",
                margin: "0 0 18px",
              }}
            >
              The Right Improvements for the Right Property
            </h2>

            <p
              style={{
                color: "#536276",
                fontSize: "16px",
                lineHeight: 1.85,
                margin: "0 0 18px",
              }}
            >
              Not every property needs the same renovation. The right scope
              depends on the condition of the home, the surrounding market, the
              target buyer, the acquisition basis, and the intended exit
              strategy.
            </p>

            <p
              style={{
                color: "#536276",
                fontSize: "16px",
                lineHeight: 1.85,
                margin: 0,
              }}
            >
              A disciplined renovation strategy helps keep the project focused
              on improvements that support functionality, presentation,
              marketability, and overall value rather than unnecessary cost.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 4 — CTA
      ========================================================= */}

      <section
        style={{
          minHeight: "100vh",
          padding: "60px 24px",
          background: "#eef4f8",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: "min(92%, 800px)",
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
              margin: "0 0 12px",
            }}
          >
            CONTINUE EXPLORING
          </p>

          <h2
            style={{
              color: "#0f2748",
              fontSize: "clamp(2.1rem, 4vw, 3rem)",
              lineHeight: 1.2,
              margin: "0 0 18px",
            }}
          >
            Learn More About
            <br />
            Our Fix & Flip Approach
          </h2>

          <p
            style={{
              color: "#536276",
              lineHeight: 1.8,
              margin: "0 auto 34px",
              maxWidth: "650px",
              fontSize: "16px",
            }}
          >
            Explore how Aveltor Group approaches acquisition, renovation,
            execution, and value creation in Fix & Flip opportunities.
          </p>

          <Link
            href="/fix-and-flip"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              padding: "15px 27px",
              borderRadius: "10px",
              background: "#c8a34d",
              color: "#071a33",
              fontWeight: 800,
              textDecoration: "none",
              boxShadow: "0 10px 25px rgba(200,163,77,.2)",
            }}
          >
            Explore Fix & Flip
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}