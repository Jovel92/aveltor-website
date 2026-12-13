import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AnalyticsConsent from "../components/AnalyticsConsent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  other: {
    "business-profile-verification": "-wdxaRx5esFXisMDpdQjwnrLphHl6LuHYx_hx08y3GA",
  },
  metadataBase: new URL("https://www.aveltorgroup.com"),
  title: "Aveltor Group | South Florida Real Estate Investments",
  description: "Aveltor Group LLC focuses on real estate investment, property renovation and investor partnerships across Miami-Dade, Broward and Palm Beach counties.",
  openGraph: {
    type: "website", siteName: "Aveltor Group", locale: "en_US",
    title: "Aveltor Group | South Florida Real Estate Investments",
    description: "Strategic property transformation and long-term value creation in South Florida.",
  },
  twitter: { card: "summary", title: "Aveltor Group | South Florida Real Estate Investments", description: "Strategic property transformation and long-term value creation in South Florida." },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}<AnalyticsConsent /></body>
    </html>
  );
}
