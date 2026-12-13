"use client";

import { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

import styles from "./Contact.module.css";

export default function Contact() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
      website: formData.get("website"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Message could not be sent");
      }

      setStatus("success");
      form.reset();
      try {
        if (localStorage.getItem("aveltor-analytics-consent-v1") === "accepted") {
          (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.("event", "generate_lead");
        }
      } catch { /* Analytics must not affect successful contact submissions. */ }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>

        <div className={styles.info}>
          <span className={styles.subtitle}>
            CONTACT US
          </span>

          <h2 className={styles.title}>
            Let's Build Something Great Together
          </h2>

          <p className={styles.description}>
            Whether you're looking to invest, partner with us, or learn
            more about our real estate opportunities, we'd love to hear
            from you.
          </p>

          <div className={styles.contactItem}>
            <MapPin size={22} />
            <span>Pompano Beach, Florida</span>
          </div>

          <div className={styles.contactItem}>
            <Mail size={22} />
            <span>connect@aveltorgroup.com</span>
          </div>

          <div className={styles.contactItem}>
            <Phone size={22} />
            <span>Coming Soon</span>
          </div>

          <a href="https://chatgpt.com/b/aveltor-group-llc" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "14px 20px", border: "1px solid #c8a34d", borderRadius: "11px", background: "#0f2748", color: "#f5d78c", fontWeight: 700, textDecoration: "none", maxWidth: "100%", boxSizing: "border-box" }}>
            <span aria-hidden="true">🤖</span> Chat with our AI Assistant ↗
          </a>
          <p style={{ color: "#64748b", fontSize: "0.95rem", lineHeight: 1.6, marginTop: "12px" }}>Learn more about Aveltor Group, our real estate strategies, and potential partnerships.</p>
        </div>

        <form
          className={styles.form}
          onSubmit={handleSubmit}
        >
          <div className={styles.field}>
            <label htmlFor="contact-name">Full Name *</label>
            <label className={styles.field}>Full Name *
          <input
            type="text"
            name="name" id="contact-name"
            placeholder="Full Name"
            aria-label="Full Name"
            autoComplete="name"
            maxLength={100}
            required
          />
          </label>
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-email">Email Address *</label>
            <label className={styles.field}>Email Address *
          <input
            type="email"
            name="email" id="contact-email"
            placeholder="Email Address"
            aria-label="Email Address"
            autoComplete="email"
            maxLength={254}
            required
          />
          </label>
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-phone">Phone Number (optional)</label>
            <label className={styles.field}>Phone Number (optional)
          <input
            type="tel"
            name="phone" id="contact-phone"
            placeholder="Phone Number"
            aria-label="Phone Number (optional)"
            autoComplete="tel"
            maxLength={40}
          />
          </label>
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-message">Message *</label>
            <label className={styles.field}>Message *
          <textarea
            name="message" id="contact-message"
            placeholder="Tell us about your investment goals..."
            aria-label="Message"
            maxLength={5000}
            rows={6}
            required
          ></textarea>
          </label>
          </div>

          <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
          <p style={{ fontSize: "0.85rem" }}>We use your information to respond to your inquiry. See our <a href="/privacy-policy" style={{ textDecoration: "underline" }}>Privacy Policy</a>.</p>
          <button
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending"
              ? "Sending..."
              : "Send Message"}
          </button>

          {status === "success" && (
            <p role="status" className={styles.successMessage}>
              Thank you! Your message has been sent successfully.
            </p>
          )}

          {status === "error" && (
            <p role="alert" className={styles.errorMessage}>
              Something went wrong. Please try again or contact us directly
              at connect@aveltorgroup.com.
            </p>
          )}
        </form>

      </div>
    </section>
  );
}