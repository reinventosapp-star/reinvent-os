"use client";

import { useEffect, useRef, useCallback } from "react";
import { GlowButton } from "./GlowButton";
import { HUDCard } from "./HUDCard";
import { Bell, ChevronRight, Zap, Target, TrendingUp } from "lucide-react";
import { useCountUp, useTypewriter } from "@/hooks/useAnimations";
import { useRouter } from "next/navigation";

const StatCounter = ({ value, label }) => {
  const numericVal = parseInt(value.replace(/[^0-9]/g, ""), 10);
  const suffix = value.replace(/[0-9,]/g, "");
  const hasComma = value.includes(",");
  const { count, ref } = useCountUp(numericVal, 2000);

  const formatCount = useCallback((num) => {
    if (hasComma) return num.toLocaleString();
    return num.toString();
  }, [hasComma]);

  return (
    <div ref={ref} className="reveal">
      <div className="font-orbitron text-2xl font-bold text-cyber-primary text-glow counter-flash">
        {formatCount(count)}{suffix}
      </div>
      <div className="font-rajdhani text-sm text-cyber-text-muted tracking-wider uppercase">
        {label}
      </div>
    </div>
  );
};

export const HeroSection = () => {
  const sectionRef = useRef(null);
  const router = useRouter();
  const { displayText, done, ref: typeRef } = useTypewriter(
    "Your system for daily reinvention.",
    35,
    800
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      if (sectionRef.current) {
        sectionRef.current.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
      }
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      data-testid="hero-section"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-cyber-bg" />
      <div className="absolute inset-0 grid-texture opacity-50" />

      <div className="absolute top-1/3 left-0 w-full">
        <div className="energy-line" style={{ animationDelay: "0s", top: "0px" }} />
        <div className="energy-line" style={{ animationDelay: "1.5s", top: "30px" }} />
        <div className="energy-line" style={{ animationDelay: "3s", top: "60px" }} />
        <div className="energy-line" style={{ animationDelay: "4.5s", top: "90px" }} />
        <div className="energy-line" style={{ animationDelay: "2s", top: "120px" }} />
      </div>

      <div className="absolute top-1/2 right-[25%] -translate-y-1/2 hidden lg:block">
        <div className="radar-pulse" style={{ animationDelay: "0s" }} />
        <div className="radar-pulse" style={{ animationDelay: "1s" }} />
        <div className="radar-pulse" style={{ animationDelay: "2s" }} />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-primary/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 md:pt-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="reveal">
            <div className="inline-flex items-center gap-2 hud-clip-sm bg-cyber-primary/10 border border-cyber-primary/30 px-4 py-1.5 mb-8">
              <span className="w-2 h-2 bg-cyber-primary animate-pulse" />
              <span className="font-orbitron text-xs tracking-[0.2em] text-cyber-primary uppercase">
                System Online
              </span>
            </div>

            <h1
              data-testid="hero-title"
              className="font-orbitron uppercase font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[0.08em] leading-tight !mb-[24px] !py-[50px] !px-[20px] glitch-hover"
              data-text="REINVENT OS"
            >
              <span className="text-cyber-text-primary">REINVENT </span>
              <span className="text-cyber-primary text-glow-strong">OS</span>
            </h1>

            <p
              ref={typeRef}
              data-testid="hero-tagline"
              className="font-orbitron text-lg sm:text-xl text-cyber-primary/90 mb-4 tracking-wide min-h-[2em]"
            >
              <span>{displayText}</span>
              {!done && <span className="typewriter-cursor" />}
            </p>

            <p className="font-rajdhani max-w-lg !text-lg !text-left !mb-[60px] text-cyber-text-muted">
              A system that helps you overcome mental resistance and take action every day.
              Gamify your wealth journey. Track habits. Destroy procrastination. Level up your reality.
            </p>

            <div className="flex flex-wrap !my-[2px] !mx-[6px] !py-[2px] !px-[2px] !gap-[150px]">
              <GlowButton
                variant="primary"
                data-testid="hero-cta-primary"
                onClick={() => router.push("/login")}
                className="relative inline-flex items-center justify-center font-orbitron uppercase transition-all duration-300 hud-clip-sm cursor-pointer border border-cyber-primary hover:bg-cyber-primary hover:text-cyber-bg hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] active:scale-[0.97] !font-bold !tracking-[0.15em] !text-center !pt-[18px] !pb-[18px] !pl-[32px] !pr-[32px] text-cyber-primary bg-cyber-primary/10 btn-ripple"
              >
                <Zap size={18} className="mr-2" />
                Initialize System
              </GlowButton>
              <GlowButton
                variant="ghost"
                data-testid="hero-cta-secondary"
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-ripple"
              >
                View Protocol
                <ChevronRight size={18} className="ml-2" />
              </GlowButton>
            </div>

            <div className="flex flex-wrap gap-8 mt-12">
              <StatCounter value="12,847" label="Active Players" />
              <StatCounter value="94%" label="Success Rate" />
              <StatCounter value="30" label="Day Protocol" />
            </div>
          </div>

          <div className="reveal animate-float">
            <HUDCard glowIntensity="strong" className="max-w-md mx-auto lg:ml-auto border-trace" data-testid="hero-quest-window">
              <div className="flex items-center gap-3 mb-6">
                <div className="hud-clip-sm bg-cyber-primary/20 p-2 icon-hover-spin">
                  <Bell size={18} className="text-cyber-primary" />
                </div>
                <span className="font-orbitron text-xs tracking-[0.25em] text-cyber-primary uppercase badge-pulse">
                  Notification
                </span>
                <div className="ml-auto flex gap-1">
                  <span className="w-2 h-2 bg-cyber-primary/60 animate-pulse" />
                  <span className="w-2 h-2 bg-cyber-primary/40 animate-pulse" style={{ animationDelay: "0.3s" }} />
                  <span className="w-2 h-2 bg-cyber-primary/20 animate-pulse" style={{ animationDelay: "0.6s" }} />
                </div>
              </div>

              <div className="hud-clip bg-cyber-accent-dark border border-cyber-primary/20 p-5 mb-5 breathe-glow">
                <div className="font-orbitron text-sm text-cyber-primary mb-3 tracking-wider">
                  QUEST: DAILY MANIFESTATION
                </div>
                <p className="font-rajdhani text-cyber-text-muted text-base leading-relaxed mb-4">
                  Complete your morning ritual sequence. Visualize your goals.
                  Write 3 affirmations. Take one bold action toward your dream life.
                </p>
                <div className="flex items-center gap-3 mb-3">
                  <Target size={16} className="text-cyber-primary" />
                  <span className="font-rajdhani text-sm text-cyber-text-muted">XP Reward: +250</span>
                </div>
                <div className="flex items-center gap-3">
                  <TrendingUp size={16} className="text-cyber-primary" />
                  <span className="font-rajdhani text-sm text-cyber-text-muted">Streak Bonus: x2.5</span>
                </div>
              </div>

              <div className="mb-3">
                <div className="flex justify-between mb-2">
                  <span className="font-orbitron text-xs text-cyber-text-muted tracking-wider">PROGRESS</span>
                  <span className="font-orbitron text-xs text-cyber-primary">75%</span>
                </div>
                <div className="h-1.5 bg-cyber-accent-dark hud-clip-sm overflow-hidden">
                  <div
                    className="h-full bg-cyber-primary progress-fill"
                    style={{ "--progress-width": "75%" }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-cyber-primary/10">
                <span className="font-rajdhani text-xs text-cyber-text-muted">Level 14 Manifestor</span>
                <span className="font-orbitron text-xs text-cyber-primary">RANK: ADEPT</span>
              </div>
            </HUDCard>
          </div>
        </div>
      </div>
    </section>
  );
};
