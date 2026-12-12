"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import styles from "./Header.module.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <a
        href="#investors"
        className={styles.investButton}
        onClick={closeMenu}
      >
        Become an Investor
      </a>

      <button
        className={styles.menuButton}
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((current) => !current)}
      >
        {menuOpen ? (
          <X size={27} strokeWidth={2} />
        ) : (
          <Menu size={27} strokeWidth={2} />
        )}
      </button>

      <nav
        id="main-navigation"
        aria-label="Main navigation"
        className={`${styles.nav} ${
          menuOpen ? styles.navOpen : ""
        }`}
      >
        <a
          href="#home"
          className={styles.link}
          onClick={closeMenu}
        >
          Home
        </a>

        <a
          href="#about"
          className={styles.link}
          onClick={closeMenu}
        >
          About Us
        </a>

        <a
          href="#services"
          className={styles.link}
          onClick={closeMenu}
        >
          Services
        </a>

        <a
          href="#investors"
          className={styles.link}
          onClick={closeMenu}
        >
          For Investors
        </a>

        <a
          href="#blog"
          className={styles.link}
          onClick={closeMenu}
        >
          Blog
        </a>

        <a
          href="#contact"
          className={styles.link}
          onClick={closeMenu}
        >
          Contact
        </a>
      </nav>
    </header>
  );
}