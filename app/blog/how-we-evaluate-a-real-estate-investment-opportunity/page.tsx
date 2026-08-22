import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Calculator,
  Hammer,
  MapPin,
  ShieldCheck,
} from "lucide-react";

export default function InvestmentOpportunityArticle() {
  const factors = [
    {
      icon: <MapPin size={22} />,
      title: "Location & Market",
      text: "We begin by understanding the neighborhood, nearby comparable sales, buyer or tenant demand, and broader market conditions.",
    },
    {
      icon: <Calculator size={22} />,
      title: "Acquisition & Project Costs",
      text: "Purchase price, closing costs, financing, renovation expenses, holding costs, and contingencies must be understood before moving forward.",
    },
    {
      icon: <Hammer size={22} />,
      title: "Renovation Scope",
      text: "We evaluate what the property actually needs, what improvements can create value, and whether the renovation budget supports the strategy.",
    },
    {
      icon: <BarChart3 size={22} />,
      title: "Exit Strategy",
      text: "Every project should begin with a clear intended exit, whether resale, long-term ownership, or another disciplined investment strategy.",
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
            REAL ESTATE INVESTING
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
            How We Evaluate a Real Estate Investment Opportunity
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
            A disciplined real estate decision begins with understanding the
            complete opportunity, not just the purchase price or the appearance
            of the property.
          </p>
        </div>
      </section>

      {/* =========================================================
          SECTION 2 — ANALYSIS + FACTORS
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
              At Aveltor Group, we believe a strong investment opportunity
              should be supported by clear numbers, realistic assumptions, and
              a strategy that can be executed responsibly. A property can look
              attractive while still presenting significant financial or
              operational risks.
            </p>

            <p
              style={{
                color: "#536276",
                fontSize: "15px",
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              Our evaluation process considers the property, surrounding
              market, renovation requirements, project costs, and intended exit
              strategy before determining whether an opportunity deserves
              further consideration.
            </p>

            <h2
              style={{
                color: "#0f2748",
                fontSize: "clamp(1.9rem, 3.5vw, 2.6rem)",
                margin: "32px 0 14px",
              }}
            >
              The Numbers Come First
            </h2>

            <p
              style={{
                color: "#536276",
                fontSize: "15px",
                lineHeight: 1.75,
                margin: "0 0 14px",
              }}
            >
              A project must make financial sense before construction begins.
              Purchase price alone does not determine whether an opportunity is
              attractive.
            </p>

            <p
              style={{
                color: "#536276",
                fontSize: "15px",
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              Renovation, financing, closing expenses, holding costs, selling
              costs, reserves, and unexpected conditions can all influence the
              final outcome.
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
          SECTION 3 — RISK + CONCLUSION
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
                RISK MANAGEMENT
              </p>

              <h2
                style={{
                  margin: "0 0 12px",
                  fontSize: "clamp(1.7rem, 3vw, 2.3rem)",
                }}
              >
                Discipline Helps Manage Risk
              </h2>

              <p
                style={{
                  margin: 0,
                  color: "#d4deea",
                  lineHeight: 1.75,
                  fontSize: "15px",
                }}
              >
                No real estate investment is without risk. The objective is not
                to eliminate uncertainty, but to understand it, plan for it,
                and avoid relying on overly optimistic assumptions.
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
              A Clear Strategy Before Moving Forward
            </h2>

            <p
              style={{
                color: "#536276",
                fontSize: "16px",
                lineHeight: 1.85,
                margin: "0 0 18px",
              }}
            >
              Ultimately, a real estate opportunity should align with a clear
              investment strategy and realistic expectations. Strong analysis
              creates the foundation for better decisions, responsible
              execution, and stronger long-term outcomes.
            </p>

            <p
              style={{
                color: "#536276",
                fontSize: "16px",
                lineHeight: 1.85,
                margin: 0,
              }}
            >
              That disciplined approach is central to how Aveltor Group
              evaluates potential opportunities throughout South Florida.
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
            Our Approach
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
            Explore the structured process Aveltor Group uses when evaluating
            and executing real estate opportunities.
          </p>

          <Link
            href="/our-approach"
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
            Explore Our Approach
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}