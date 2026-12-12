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
        </div>

        <form
          className={styles.form}
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            aria-label="Full Name"
            autoComplete="name"
            maxLength={100}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            aria-label="Email Address"
            autoComplete="email"
            maxLength={254}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            aria-label="Phone Number (optional)"
            autoComplete="tel"
            maxLength={40}
          />

          <textarea
            name="message"
            placeholder="Tell us about your investment goals..."
            aria-label="Message"
            maxLength={5000}
            rows={6}
            required
          ></textarea>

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