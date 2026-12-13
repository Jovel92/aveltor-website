import Image from "next/image";
import styles from "./FeaturedProperties.module.css";

const properties = [
  {
    image: "/property1.png",
    alt: "Illustrative luxury family home",
    title: "Luxury Family Home",
    market: "Miami-Dade County",
    price: "$895,000",
    details: "4 beds • 3 baths • 2,850 sqft",
  },
  {
    image: "/property2.png",
    alt: "Illustrative modern investment property",
    title: "Modern Investment Property",
    market: "Broward County",
    price: "$725,000",
    details: "3 beds • 2 baths • 2,150 sqft",
  },
  {
    image: "/property3.png",
    alt: "Illustrative premium residence",
    title: "Premium Residence",
    market: "Palm Beach County",
    price: "$640,000",
    details: "4 beds • 3 baths • 2,420 sqft",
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
                  width={1000}
                  height={800}
                  className={styles.image}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <div className={styles.cardContent}>
                <span className={styles.exampleLabel}>Illustrative property</span>
                <h3>{property.title}</h3>
                <p>Target market: {property.market}</p>
                <p className={styles.price}>Illustrative price: {property.price}</p>
                <p>{property.details}</p>
              </div>
            </div>
          ))}
        </div>

        <p className={styles.disclaimer}>
          Illustrative properties and example prices representing our investment focus, not verified property locations or listings. These are not current Aveltor Group projects or available investment offerings.
        </p>

      </div>
    </section>
  );
}