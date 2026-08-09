import styles from "./Services.module.css";
import {
  House,
  Building2,
  Handshake,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: <House size={24} strokeWidth={1.8} />,
    number: "01",
    title: "Fix & Flip",
    description:
      "We acquire, renovate, and reposition undervalued properties with a disciplined approach focused on creating value.",
  },
  {
    icon: <Building2 size={24} strokeWidth={1.8} />,
    number: "02",
    title: "Rental Properties",
    description:
      "We identify quality rental opportunities designed to generate stable income and support long-term appreciation.",
  },
  {
    icon: <Handshake size={24} strokeWidth={1.8} />,
    number: "03",
    title: "Investor Partnerships",
    description:
      "We partner with investors through carefully selected real estate opportunities built around transparency and long-term value.",
  },
];

export default function Services() {
  return (
    <section id="services" className={styles.services}>
      <div className={styles.container}>
        {/* ================= HEADER ================= */}

        <div className={styles.heading}>
          <div>
            <span className={styles.eyebrow}>WHAT WE DO</span>

            <h2 className={styles.title}>
              Strategic Real Estate
              <br />
              Solutions.
            </h2>
          </div>

          <p className={styles.subtitle}>
            From property acquisition to renovation and investor partnerships,
            our approach is built around disciplined execution, transparency,
            and long-term value creation.
          </p>
        </div>

        {/* ================= SERVICES ================= */}

        <div className={styles.cards}>
          {services.map((service) => (
            <article className={styles.card} key={service.number}>
              <div className={styles.cardTop}>
                <div className={styles.icon}>{service.icon}</div>

                <span className={styles.number}>{service.number}</span>
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <a href="#contact" className={styles.learn}>
                <span>Learn More</span>
                <ArrowRight size={17} strokeWidth={2} />
              </a>
            </article>
          ))}
        </div>

        {/* ================= CTA ================= */}

        <div className={styles.bottom}>
          <a href="#contact" className={styles.button}>
            Explore Our Services
            <ArrowRight size={18} strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </section>
  );
}