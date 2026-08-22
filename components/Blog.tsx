import {
  ArrowRight,
  Building2,
  ChartNoAxesCombined,
  Hammer,
} from "lucide-react";

import styles from "./Blog.module.css";

const posts = [
  {
    category: "REAL ESTATE INVESTING",
    title: "How We Evaluate a Real Estate Investment Opportunity",
    description:
      "A disciplined acquisition process starts with understanding the property, the market, renovation costs, and the potential for long-term value creation.",
    icon: ChartNoAxesCombined,
    href: "/blog/how-we-evaluate-a-real-estate-investment-opportunity",
  },
  {
    category: "RENOVATION",
    title: "Why Renovation Strategy Matters in Fix & Flip Investing",
    description:
      "Successful renovations require more than cosmetic improvements. Budget control, project planning, and the right contractors can directly affect the outcome of a project.",
    icon: Hammer,
    href: "/blog/renovation-strategy-fix-and-flip",
  },
  {
    category: "SOUTH FLORIDA",
    title: "What We Look For in South Florida Real Estate Markets",
    description:
      "Location, demand, neighborhood conditions, property fundamentals, and exit strategy all play an important role when evaluating opportunities across South Florida.",
    icon: Building2,
    href: "/blog/what-we-look-for-in-south-florida-real-estate-markets",
  },
];

export default function Blog() {
  return (
    <section id="blog" className={styles.blog}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>
            INSIGHTS & RESOURCES
          </span>

          <h2 className={styles.title}>
            Real Estate Insights
            <br />
            From Aveltor Group
          </h2>

          <p className={styles.subtitle}>
            Explore practical insights about real estate investing, renovation,
            market analysis, and the strategies that guide our approach.
          </p>
        </div>

        <div className={styles.grid}>
          {posts.map((post) => {
            const Icon = post.icon;

            return (
              <article className={styles.card} key={post.title}>
                <div className={styles.cardTop}>
                  <div className={styles.icon}>
                    <Icon size={24} strokeWidth={1.8} />
                  </div>

                  <span className={styles.category}>
                    {post.category}
                  </span>
                </div>

                <h3>{post.title}</h3>

                <p>{post.description}</p>

                <a href={post.href} className={styles.readMore}>
                  Read More
                  <ArrowRight size={17} />
                </a>
              </article>
            );
          })}
        </div>

        <div className={styles.bottom}>
          <div className={styles.bottomText}>
            <span>
              KNOWLEDGE BUILDS BETTER DECISIONS
            </span>

            <p>
              Our goal is to share useful information that helps investors
              better understand real estate opportunities and the principles
              behind disciplined investing.
            </p>
          </div>

          <a href="#contact" className={styles.button}>
            Connect With Us
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}