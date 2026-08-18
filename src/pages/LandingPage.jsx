
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/landing/Hero";
import LiveTicker from "../components/landing/LiveTracker";
import StatsBar from "../components/landing/StatsBar";
import Features from "../components/landing/Features";
import HowItWorks from "../components/landing/HowItWorks";
import Testimonials from "../components/landing/Testimonials";
import CTA from "../components/landing/CTA";

function LandingPage() {
  const { hash } = useLocation();

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // ✅ Agar URL me #features / #how-it-works / #reviews hash hai
  // (jaise Navbar se kisi doosre page se click karke aaye ho),
  // to sections render hone ke baad wahan scroll karo.
  useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <Hero />
      <LiveTicker />
      <StatsBar />
      <Features />
      <HowItWorks />
      <Testimonials />
      <CTA />
    </>
  );
}

export default LandingPage;