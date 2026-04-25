import { ScrollProgress } from "@/components/ScrollProgress";
import { CursorGlow } from "@/components/CursorGlow";
import { Navbar } from "@/components/Navbar";
import { TickerBar } from "@/components/TickerBar";
import { HeroSection } from "@/components/HeroSection";
import { ProblemSection } from "@/components/ProblemSection";
import { StatsSection } from "@/components/StatsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { TerminalSection } from "@/components/TerminalSection";
import { VisionSection } from "@/components/VisionSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { ComparisonSection } from "@/components/ComparisonSection";
import { SocialProofSection } from "@/components/SocialProofSection";
import { PricingSection } from "@/components/PricingSection";
import { FAQSection } from "@/components/FAQSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { ParticleField } from "@/components/ParticleField";
import { SectionDivider } from "@/components/SectionDivider";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-cyber-bg overflow-x-hidden">
      <div className="scanline-overlay" />
      <div className="fixed inset-0 grid-texture opacity-30 pointer-events-none z-0" />
      <ParticleField />
      <CursorGlow />

      <ScrollProgress />
      <Navbar />
      <TickerBar />
      <main>
        <HeroSection />
        <SectionDivider />
        <ProblemSection />
        <StatsSection />
        <SectionDivider />
        <HowItWorksSection />
        <TerminalSection />
        <VisionSection />
        <SectionDivider />
        <FeaturesSection />
        <ComparisonSection />
        <SectionDivider />
        <SocialProofSection />
        <PricingSection />
        <SectionDivider />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
