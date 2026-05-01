import { useEffect, useRef, useState } from "react";
import BeforeAfter from "../components/sections/BeforeAfter";
import BenefitsGrid from "../components/sections/BenefitsGrid";
import ComparisonTable from "../components/sections/ComparisonTable";
import DermEndorsement from "../components/sections/DermEndorsement";
import FAQAccordion from "../components/sections/FAQAccordion";
import FinalCTA from "../components/sections/FinalCTA";
import GuaranteeBanner from "../components/sections/GuaranteeBanner";
import HeroSection from "../components/sections/HeroSection";
import HowItWorks from "../components/sections/HowItWorks";
import MediaLogos from "../components/sections/MediaLogos";
import StickyBar from "../components/sections/StickyBar";
import StoryTestimonials from "../components/sections/StoryTestimonials";
import VideoProof from "../components/sections/VideoProof";

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setShowSticky(!entry.isIntersecting),
      { threshold: 0.1 },
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen" style={{ backgroundColor: "#F2E8E1" }}>
      <div ref={heroRef}>
        <HeroSection />
      </div>
      <DermEndorsement />
      <MediaLogos />
      <BeforeAfter />
      <HowItWorks />
      <BenefitsGrid />
      <VideoProof />
      <StoryTestimonials />
      <ComparisonTable />
      <FAQAccordion />
      <GuaranteeBanner />
      <FinalCTA />
      <StickyBar visible={showSticky} />
    </main>
  );
}
