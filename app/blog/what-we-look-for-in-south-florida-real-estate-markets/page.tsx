import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  MapPin,
  SearchCheck,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

export default function SouthFloridaMarketsArticle() {
  const factors = [
    {
      icon: <MapPin size={22} />,
      title: "Location & Neighborhood",
      text: "We evaluate the specific area, surrounding properties, access, nearby amenities, and neighborhood conditions that influence buyer and tenant demand.",
    },
    {
      icon: <SearchCheck size={22} />,
      title: "Comparable Sales",
      text: "Recent closed sales help establish realistic market expectations and provide a stronger basis for estimating potential value.",
    },
    {
      icon: <Building2 size={22} />,
      title: "Property Fundamentals",
      text: "Layout, condition, construction, major systems, lot characteristics, and improvement potential all affect how a property fits the local market.",
    },
    {
      icon: <TrendingUp size={22} />,
      title: "Demand & Exit Strategy",
      text: "We consider who the likely buyer or tenant may be, how competitive the property could become, and whether the intended exit strategy fits the area.",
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
            SOUTH FLORIDA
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
            What We Look For in South Florida Real Estate Markets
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
            South Florida offers a wide range of real estate opportunities, but
            every market, neighborhood, and property must be evaluated within
            its own local context.
          </p>
        </div>
      </section>

      {/* =========================================================
          SECTION 2 — MARKET ANALYSIS + FACTORS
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
              Real estate is highly local. A property that may perform well in
              one neighborhood can face very different conditions only a short
              distance away.
            </p>

            <p
              style={{
                color: "#536276",
                fontSize: "15px",
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              At Aveltor Group, we evaluate opportunities across South Florida
              by looking beyond broad market headlines and focusing on the
              fundamentals of the specific property and surrounding area.
            </p>

            <h2
              style={{
                color: "#0f2748",
                fontSize: "clamp(1.9rem, 3.5vw, 2.6rem)",
                margin: "32px 0 14px",
              }}
            >
              Local Fundamentals Matter
            </h2>

            <p
              style={{
                color: "#536276",
                fontSize: "15px",
                lineHeight: 1.75,
                margin: "0 0 14px",
              }}
            >
              Miami-Dade, Broward, and Palm Beach each contain multiple
              submarkets with different price points, housing characteristics,
              demand patterns, and renovation expectations.
            </p>

            <p
              style={{
                color: "#536276",
                fontSize: "15px",
                lineHeight: 1.75,
                margin: 0,
              }}
            >
              Understanding those differences helps create more realistic
              assumptions when analyzing acquisition, renovation, resale, or
              long-term ownership opportunities.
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
          SECTION 3 — DISCIPLINE + CONCLUSION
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
                MARKET DISCIPLINE
              </p>

              <h2
                style={{
                  margin: "0 0 12px",
                  fontSize: "clamp(1.7rem, 3vw, 2.3rem)",
                }}
              >
                We Evaluate the Property, Not Just the Market
              </h2>

              <p
                style={{
                  margin: 0,
                  color: "#d4deea",
                  lineHeight: 1.75,
                  fontSize: "15px",
                }}
              >
                Strong market conditions do not automatically make every
                property a strong investment. The acquisition basis, condition,
                project scope, surrounding comparables, and intended strategy
                must still support the opportunity.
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
              A Strategy Built Around the Local Market
            </h2>

            <p
              style={{
                color: "#536276",
                fontSize: "16px",
                lineHeight: 1.85,
                margin: "0 0 18px",
              }}
            >
              Every property should be evaluated according to the realities of
              the area in which it competes. Renovation level, pricing,
              expected demand, and exit strategy should all reflect local
              market conditions rather than broad assumptions.
            </p>

            <p
              style={{
                color: "#536276",
                fontSize: "16px",
                lineHeight: 1.85,
                margin: 0,
              }}
            >
              This local, disciplined perspective is central to how Aveltor
              Group evaluates opportunities throughout Miami-Dade, Broward, and
              Palm Beach.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 4 — RENTAL PROPERTIES CTA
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
            Explore Our Approach to
            <br />
            Rental Properties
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
            Learn how Aveltor Group evaluates rental opportunities with a focus
            on property fundamentals, income potential, market demand, and
            long-term value.
          </p>

          <Link
            href="/rental-properties"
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
            Explore Rental Properties
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}