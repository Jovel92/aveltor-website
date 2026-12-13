import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <div className={styles.textBox}>
          <div className={styles.logoBlock}>
            <Image
              src="/Logo-Footer.png"
              alt="Aveltor Group"
              width={1000}
              height={667}
              priority
              className={styles.logo}
            />
            <p className={styles.brandMotto}>Integrity • Excellence • Value • Partnership</p>
          </div>

          <h1 className={styles.title}>
            Building Wealth Through Strategic
            <br />
            Real Estate Investments
          </h1>

          <p className={styles.market}>Fix &amp; Flip Investments in South Florida — Miami-Dade • Broward • Palm Beach</p>

          <p className={styles.subtitle}>
            Helping investors build long-term wealth through carefully selected
            real estate opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}