"use client";

import { SectionWrapper } from "./SectionWrapper";
import { GlowButton } from "./GlowButton";
import { Zap } from "lucide-react";
import { useRouter } from "next/navigation";

export const CTASection = () => {
  const router = useRouter();

  return (
    <SectionWrapper id="cta" className="relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyber-primary/5 rounded-full blur-[100px]" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="radar-pulse" style={{ animationDelay: "0s" }} />
        <div className="radar-pulse" style={{ animationDelay: "1s" }} />
        <div className="radar-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="text-center relative z-10 reveal">
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyber-primary/50" />
          <div className="w-2 h-2 bg-cyber-primary/60 rotate-45 animate-pulse" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-cyber-primary/50" />
        </div>

        <h2
          data-testid="cta-heading"
          className="font-orbitron font-bold text-3xl sm:text-4xl lg:text-5xl text-cyber-text-primary uppercase tracking-wider mb-6 animate-text-glow glitch-hover"
          data-text="Ready To take action"
        >
          Ready To <span className="text-cyber-primary">take action</span><br />
        </h2>

        <p className="font-rajdhani text-lg text-cyber-text-muted max-w-lg mx-auto mb-10 leading-relaxed">
          Join players who stopped relying on motivation and started using system that makes them act.
        </p>

        <GlowButton
          variant="primary"
          className="text-lg px-12 py-5 btn-ripple animate-glow-pulse"
          data-testid="final-cta-button"
          onClick={() => router.push("/login")}
        >
          <Zap size={20} className="mr-3" />
          Begin execution
        </GlowButton>

        <p className="font-rajdhani text-sm text-cyber-text-muted/60 mt-6">
          Free to start. No credit card required. Cancel anytime.
        </p>

        <div className="flex items-center justify-center gap-4 mt-10">
          <div className="h-px w-8 bg-cyber-primary/30" />
          <div className="h-px w-4 bg-cyber-primary/50" />
          <div className="h-px w-2 bg-cyber-primary/40" />
        </div>
      </div>
    </SectionWrapper>
  );
};
