import Image from "next/image";
import styles from "./FeaturedProperties.module.css";

const properties = [
  {
    image: "/property1.png",
    alt: "Luxury Family Home",
  },
  {
    image: "/property2.png",
    alt: "Modern Investment Property",
  },
  {
    image: "/property3.png",
    alt: "Premium Residence",
  },
];

export default function FeaturedProperties() {
  return (
    <section className={styles.properties}>
      <div className={styles.container}>

        <span className={styles.subtitle}>
          FEATURED PROPERTIES
        </span>

        <h2 className={styles.title}>
          Discover Our Real Estate Investment Focus
        </h2>

        <div className={styles.grid}>
          {properties.map((property, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={property.image}
                  alt={property.alt}
                  width={700}
                  height={900}
                  className={styles.image}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </div>
          ))}
        </div>

        <p style={{ textAlign: "center", marginTop: "24px", color: "#475569", fontSize: "0.9rem" }}>
          Illustrative properties representing our investment focus. These are not current Aveltor Group projects or available investment offerings.
        </p>

      </div>
    </section>
  );
}