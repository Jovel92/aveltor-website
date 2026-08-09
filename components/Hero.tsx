import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <div className={styles.textBox}>
          <Image
            src="/Logo-Hero.png"
            alt="Aveltor Group"
            width={420}
            height={110}
            priority
            className={styles.logo}
          />

          <h1 className={styles.title}>
            Building Wealth Through Strategic
            <br />
            Real Estate Investments
          </h1>

          <p className={styles.subtitle}>
            Helping investors build long-term wealth through carefully selected
            real estate opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}