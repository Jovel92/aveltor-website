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
          Discover Our Latest Investment Opportunities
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
                  priority={index === 0}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}