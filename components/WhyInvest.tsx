import {
  ShieldCheck,
  TrendingUp,
  Handshake,
  Award,
} from "lucide-react";
import styles from "./WhyInvest.module.css";

const benefits = [
  {
    icon: <ShieldCheck size={42} />,
    title: "Integrity",
    text: "We believe trust is the foundation of every successful real estate investment.",
  },
  {
    icon: <TrendingUp size={42} />,
    title: "Strategic Investments",
    text: "We carefully identify opportunities with strong long-term growth potential.",
  },
  {
    icon: <Handshake size={42} />,
    title: "Trusted Partnerships",
    text: "Our goal is to build lasting relationships based on transparency and shared success.",
  },
  {
    icon: <Award size={42} />,
    title: "Excellence",
    text: "Every project reflects our dedication to quality, professionalism, and value creation.",
  },
];

export default function WhyInvest() {
  return (
    <section className={styles.whyInvest}>
      <div className={styles.container}>
        <span className={styles.subtitle}>
          WHY INVEST WITH US
        </span>

        <h2 className={styles.title}>
          Building Long-Term Value Through
          <br />
          Strategic Real Estate Investments
        </h2>

        <div className={styles.grid}>
          {benefits.map((item, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.icon}>
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}