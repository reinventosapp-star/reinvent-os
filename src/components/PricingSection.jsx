"use client";

import { SectionWrapper } from "./SectionWrapper";
import { HUDCard } from "./HUDCard";
import { GlowButton } from "./GlowButton";
import { Check, Zap } from "lucide-react";
import { useRouter } from "next/navigation";

const tiers = [
  {
    name: "Recruit",
    price: "0",
    period: "Free Forever",
    badge: null,
    features: [
      "3 daily quests",
      "Basic XP tracking",
      "Streak counter",
      "Community access",
    ],
    cta: "Start Free",
    featured: false,
  },
  {
    name: "Operative",
    price: "19",
    period: "per month",
    badge: "MOST POPULAR",
    features: [
      "Unlimited daily quests",
      "Advanced analytics",
      "AI-curated affirmations",
      "Rank progression",
      "Manifestation journal",
      "Priority support",
    ],
    cta: "Deploy Operative",
    featured: true,
  },
  {
    name: "Commander",
    price: "49",
    period: "per month",
    badge: null,
    features: [
      "Everything in Operative",
      "1-on-1 coaching sessions",
      "Custom quest generator",
      "API access",
      "White-glove onboarding",
    ],
    cta: "Take Command",
    featured: false,
  },
];

export const PricingSection = () => {
  const router = useRouter();
  return (
    <SectionWrapper id="pricing">
      <div className="text-center mb-16 reveal">
        <div className="inline-flex items-center gap-2 hud-clip-sm bg-cyber-primary/10 border border-cyber-primary/30 px-4 py-1.5 mb-6">
          <span className="font-orbitron text-xs tracking-[0.2em] text-cyber-primary uppercase">
            Access Tiers
          </span>
        </div>
        <h2 className="font-orbitron font-semibold text-3xl sm:text-4xl text-cyber-text-primary uppercase tracking-wider mb-4">
          Choose Your <span className="text-cyber-primary text-glow">Level</span>
        </h2>
        <p className="font-rajdhani text-lg text-cyber-text-muted max-w-2xl mx-auto">
          Free forever or unlock the full protocol. Upgrade, downgrade, or cancel anytime.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8 stagger-children items-stretch">
        {tiers.map((tier) => (
          <div key={tier.name} className={`reveal ${tier.featured ? "lg:-translate-y-4" : ""}`}>
            <HUDCard
              glowIntensity={tier.featured ? "strong" : "normal"}
              className="h-full"
            >
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 hud-clip-sm bg-cyber-primary px-4 py-1 z-20 shadow-[0_0_20px_rgba(0,229,255,0.6)]">
                  <span className="font-orbitron text-[10px] tracking-[0.25em] text-cyber-bg font-bold">
                    {tier.badge}
                  </span>
                </div>
              )}
              <div className="font-orbitron text-xs tracking-[0.25em] text-cyber-text-muted uppercase mb-4">
                TIER // {tier.name}
              </div>
              <div className="mb-6 flex items-baseline gap-2">
                <span className="font-orbitron text-5xl font-bold text-cyber-primary text-glow">
                  ${tier.price}
                </span>
                <span className="font-rajdhani text-sm text-cyber-text-muted">
                  / {tier.period}
                </span>
              </div>

              <div className="h-px bg-cyber-primary/20 mb-5" />

              <ul className="space-y-3 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 font-rajdhani text-sm text-cyber-text-muted">
                    <Check size={16} className="text-cyber-primary shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <GlowButton
                variant={tier.featured ? "primary" : "ghost"}
                className="w-full justify-center"
                onClick={() => router.push("/login")}
              >
                {tier.featured && <Zap size={16} className="mr-2" />}
                {tier.cta}
              </GlowButton>
            </HUDCard>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};
