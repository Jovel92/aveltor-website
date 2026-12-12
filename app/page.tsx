import type { Metadata } from "next";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import About from "../components/About";
import FeaturedProperties from "../components/FeaturedProperties";
import WhyInvest from "../components/WhyInvest";
import Investors from "../components/Investors";
import Blog from "@/components/Blog";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { url: "/" } };

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "Aveltor Group LLC", url: "https://www.aveltorgroup.com/", email: "connect@aveltorgroup.com", logo: "https://www.aveltorgroup.com/Logo-Hero.png", areaServed: ["Miami-Dade County", "Broward County", "Palm Beach County"] }).replace(/</g, "\\u003c") }} />
      <Header />
      <Hero />
      <About />
      <Services />
      <FeaturedProperties />
      <WhyInvest />
      <Investors />
      <Blog />
      <Contact />
      <Footer />
    </>
  );
}