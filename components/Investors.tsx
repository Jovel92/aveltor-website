import {
  ArrowRight,
  Hammer,
  Handshake,
  SearchCheck,
  TrendingUp,
} from "lucide-react";

import styles from "./Investors.module.css";

const steps = [
  {
    number: "01",
    title: "Connect With Us",
    description:
      "Share your investment objectives and begin a conversation with our team about potential real estate opportunities.",
    icon: Handshake,
  },
  {
    number: "02",
    title: "Investment Review",
    description:
      "We analyze opportunities and present carefully selected real estate projects aligned with our investment criteria.",
    icon: SearchCheck,
  },
  {
    number: "03",
    title: "Acquire & Renovate",
    description:
      "Our team coordinates acquisition, renovation, and project execution with a disciplined approach from start to finish.",
    icon: Hammer,
  },
  {
    number: "04",
    title: "Long-Term Value",
    description:
      "Our focus is creating lasting value through disciplined real estate investment and strong investor partnerships.",
    icon: TrendingUp,
  },
];

export default function Investors() {
  return (
    <section id="investors" className={styles.investors}>
      <div className={styles.container}>

        {/* ================= HEADER ================= */}

        <div className={styles.heading}>
          <span className={styles.eyebrow}>FOR INVESTORS</span>

          <h2 className={styles.title}>
            Partner With Aveltor Group
            <br />
            To Build Long-Term Wealth
          </h2>

          <p className={styles.subtitle}>
            A disciplined and transparent approach designed to connect
            investors with carefully selected real estate opportunities
            throughout South Florida.
          </p>
        </div>

        {/* ================= STEPS ================= */}

        <div className={styles.steps}>
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div className={styles.card} key={step.number}>
                <div className={styles.number}>{step.number}</div>

                <div className={styles.icon}>
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </div>
            );
          })}
        </div>

        {/* ================= CTA ================= */}

        <div className={styles.bottom}>
          <div className={styles.ctaText}>
            <span>READY TO START A CONVERSATION?</span>

            <p>
              Learn more about partnering with Aveltor Group on future real
              estate investment opportunities.
            </p>
          </div>

          <a href="/investor-presentation" className={styles.button}>
            View Investor Presentation
            <ArrowRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}