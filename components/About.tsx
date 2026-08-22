import styles from "./About.module.css";

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>

        {/* LADO IZQUIERDO */}
        <div className={styles.visual}>
          <div className={styles.visualContent}>
            <p className={styles.location}>SOUTH FLORIDA</p>

            <h2 className={styles.visualTitle}>
              Strategic Real Estate
              <br />
              Investment Opportunities
            </h2>

            <div className={styles.counties}>
              <span className={styles.county}>Miami-Dade</span>
              <span className={styles.county}>Broward</span>
              <span className={styles.county}>Palm Beach</span>
            </div>
          </div>
        </div>

        {/* LADO DERECHO */}
        <div className={styles.content}>
          <p className={styles.eyebrow}>ABOUT AVELTOR GROUP</p>

          <h2 className={styles.title}>
            Built on Integrity.
            <br />
            Focused on Long-Term Value.
          </h2>

          <p className={styles.intro}>
            Aveltor Group is a real estate investment company focused on
            identifying, improving, and repositioning opportunities throughout
            South Florida. Our approach combines disciplined analysis,
            thoughtful execution, and strong partnerships to create lasting
            value.
          </p>

          <p className={styles.description}>
            We believe successful real estate investing begins with the right
            opportunity, continues with responsible project management, and is
            strengthened by transparent relationships with our partners and
            investors.
          </p>

          {/* MISSION / VISION */}
          <div className={styles.cards}>
            <div className={styles.card}>
              <div className={styles.icon}>◎</div>

              <div>
                <h3>Our Mission</h3>
                <p>
                  Create sustainable value through strategic real estate
                  investments executed with discipline, transparency, and
                  professionalism.
                </p>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.icon}>◉</div>

              <div>
                <h3>Our Vision</h3>
                <p>
                  Build a trusted real estate investment platform recognized
                  for quality projects, strong partnerships, and long-term
                  value creation.
                </p>
              </div>
            </div>
          </div>

          {/* VALORES */}
          <div className={styles.values}>
            <div className={styles.value}>
              <span className={styles.valueIcon}>◇</span>
              Integrity
            </div>

            <div className={styles.value}>
              <span className={styles.valueIcon}>◇</span>
              Excellence
            </div>

            <div className={styles.value}>
              <span className={styles.valueIcon}>◇</span>
              Partnership
            </div>
          </div>

          {/* BOTÓN */}
          <a href="/our-approach" className={styles.button}>
            Explore Our Approach
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}