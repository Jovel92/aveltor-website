"use client";

import { useEffect, useState } from "react";

const key = "aveltor-analytics-consent-v1";
const measurementId = "G-FB2EBTN4C6";
type Choice = "accepted" | "rejected";
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; [key: string]: unknown };

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(key); } catch {}
    if (saved === "accepted" || saved === "rejected") setChoice(saved);
    else setOpen(true);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || choice !== "accepted") return;
    const w = window as unknown as AnalyticsWindow;
    w["ga-disable-" + measurementId] = false;
    if (document.getElementById("aveltor-ga")) return;
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer!.push(arguments); };
    w.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    w.gtag("js", new Date());
    w.gtag("config", measurementId, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement("script");
    script.id = "aveltor-ga";
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.appendChild(script);
  }, [ready, choice]);

  function choose(next: Choice) {
    const w = window as unknown as AnalyticsWindow;
    w["ga-disable-" + measurementId] = next === "rejected";
    if (next === "rejected") w.gtag?.("consent", "update", { analytics_storage: "denied" });
    try { localStorage.setItem(key, next); } catch {}
    if (next === "rejected") {
      for (const item of document.cookie.split(";")) {
        const name = item.split("=")[0].trim();
        if (name === "_ga" || name.startsWith("_ga_")) {
          for (const domain of ["", "; domain=" + location.hostname, "; domain=aveltorgroup.com"]) {
            document.cookie = name + "=; Max-Age=0; path=/" + domain;
          }
        }
      }
    }
    setChoice(next);
    setOpen(false);
    if (choice === "accepted" && next === "rejected") location.reload();
  }

  if (!ready) return null;
  const button = { padding: "10px 14px", border: "1px solid #D4AF37", borderRadius: 6, cursor: "pointer", fontWeight: 600 } as const;
  return <>
    <button type="button" onClick={() => setOpen(true)} style={{ alignSelf: "center", margin: "12px", color: "#0B192C", background: "#fff", textDecoration: "underline", fontSize: 13 }}>Cookie Preferences</button>
    {open && <section aria-label="Analytics cookie preferences" style={{ position: "fixed", bottom: 16, left: 16, right: 16, maxWidth: 640, margin: "auto", zIndex: 9999, background: "#0B192C", color: "#fff", border: "1px solid #D4AF37", borderRadius: 12, padding: 20, boxShadow: "0 8px 32px #0005" }}>
      <h2 style={{ fontSize: 19, fontWeight: 700, marginBottom: 8 }}>Your privacy choices</h2>
      <p style={{ fontSize: 14, lineHeight: 1.6 }}>We use optional analytics cookies to understand website usage and improve your experience. You can accept or reject analytics and change your choice at any time. <a href="/privacy-policy" style={{ color: "#D4AF37", textDecoration: "underline" }}>Privacy Policy</a>.</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 16 }}>
        <button type="button" onClick={() => choose("accepted")} style={{ ...button, background: "#D4AF37", color: "#0B192C" }}>Accept Analytics</button>
        <button type="button" onClick={() => choose("rejected")} style={{ ...button, background: "#D4AF37", color: "#0B192C" }}>Reject Analytics</button>
      </div>
    </section>}
  </>;
}
