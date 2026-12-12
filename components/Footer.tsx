import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Mail,
  Phone,
  Building2,
  Users,
  UserRound,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa";

import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.overlay}></div>
      <div className={styles.glow}></div>

      <div className={styles.container}>

        {/* ================= BRAND ================= */}

        <div className={styles.brandSection}>
          <Image
            src="/Logo-Footer.png"
            alt="Aveltor Group"
            width={460}
            height={115}
            className={styles.logo}
            priority
          />

          <h2 className={styles.title}>
            Building Wealth Through Strategic
            <br />
            Real Estate Investments
          </h2>

          <p className={styles.subtitle}>
            Integrity • Excellence • Value • Partnership
          </p>
        </div>

        <div className={styles.separator}></div>

        {/* ================= COLUMNS ================= */}

        <div className={styles.columns}>

          {/* ================= SERVICE AREA ================= */}

          <div className={styles.column}>
            <h3>Service Area</h3>

            <div className={styles.columnContent}>

              <div className={styles.serviceArea}>
                <div className={styles.mapIcon}>
                  <MapPin size={26} />
                </div>

                <div className={styles.serviceAreaText}>
                  <strong>South Florida</strong>

                  <span>
                    Strategic real estate opportunities across our primary
                    markets.
                  </span>
                </div>
              </div>

              <div className={styles.counties}>
                <div className={styles.county}>
                  <Building2 size={18} />
                  <span>Miami-Dade</span>
                </div>

                <div className={styles.county}>
                  <Building2 size={18} />
                  <span>Broward</span>
                </div>

                <div className={styles.county}>
                  <Building2 size={18} />
                  <span>Palm Beach</span>
                </div>
              </div>

            </div>
          </div>

          {/* ================= FOUNDERS ================= */}

          <div className={styles.column}>
            <h3>Founders</h3>

            <div className={styles.columnContent}>

              <div className={styles.foundersIntro}>
                <Users size={20} />
                <span>Aveltor Group Leadership</span>
              </div>

              <div className={styles.founder}>
                <div className={styles.founderName}>
                  <UserRound size={17} />
                  <strong>Jovel Acosta</strong>
                </div>
              </div>

              <div className={styles.founder}>
                <div className={styles.founderName}>
                  <UserRound size={17} />
                  <strong>Yoanys Alvarez</strong>
                </div>
              </div>

              {/* ================= GENERAL COMPANY CONTACT ================= */}

              <div
                style={{
                  marginTop: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px",
                }}
              >
                <div className={styles.founder}>
                  <div className={styles.founderName} style={{ minHeight: "29px", gap: "10px", color: "#dbe5f0", fontSize: "14px" }}>
                    <Phone size={17} />
                    <span>Coming Soon</span>
                  </div>
                </div>

                <a
                  href="mailto:connect@aveltorgroup.com"
                  className={styles.email}
                >
                  <Mail size={17} />
                  <span>connect@aveltorgroup.com</span>
                </a>
              </div>

            </div>
          </div>

          {/* ================= FOLLOW US ================= */}

          <div className={styles.column}>
            <h3>Follow Us</h3>

            <div className={styles.columnContent}>

              <div className={styles.socialIntro}>
                <span>Connect With Aveltor Group</span>
              </div>

              <div className={styles.socialLinks}>

                <a
                  href="https://www.facebook.com/profile.php?id=61591670949806"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aveltor Group Facebook"
                >
                  <FaFacebookF />
                  <span>Facebook</span>
                </a>

                <a
                  href="https://www.instagram.com/aveltorgroup/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aveltor Group Instagram"
                >
                  <FaInstagram />
                  <span>Instagram</span>
                </a>

                <a
                  href="https://www.tiktok.com/@aveltorgroup"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Aveltor Group TikTok"
                >
                  <FaTiktok />
                  <span>TikTok</span>
                </a>

              </div>
            </div>
          </div>

        </div>

        {/* ================= COPYRIGHT ================= */}

        <div className={styles.bottom}>
          <p>© 2026 Aveltor Group. All Rights Reserved.</p>
          <nav aria-label="Legal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px 24px", marginTop: "12px", fontSize: "13px", color: "#dbe5f0" }}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-use">Terms of Use</Link>
            <Link href="/investment-disclaimer">Investment Disclaimer</Link>
          </nav>
        </div>

      </div>
    </footer>
  );
}