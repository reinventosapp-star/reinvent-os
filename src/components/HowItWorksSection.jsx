import { SectionWrapper } from "./SectionWrapper";
import { HUDCard } from "./HUDCard";
import { Download, Crosshair, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Download,
    title: "Initialize Protocol",
    description: "Set your manifestation targets. Define your ideal reality. The system maps your path and creates a personalized  action sequence.",
    detail: "CALIBRATING NEURAL PATHWAYS...",
  },
  {
    number: "02",
    icon: Crosshair,
    title: "Execute Daily Missions",
    description: "Each day you receive tailored quests — affirmations, visualizations, habit triggers, and micro-actions designed to rewire limiting beliefs.",
    detail: "DEPLOYING HABIT ARCHITECTURE...",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Level Up Reality",
    description: "Track streaks, earn XP, unlock ranks. Watch as consistent action compounds into real-world results. Your reality shifts as your mindset transforms.",
    detail: "REALITY MATRIX: SHIFTING...",
  },
];

export const HowItWorksSection = () => {
  return (
    <SectionWrapper id="how-it-works" className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-primary/[0.02] to-transparent" />

      <div className="text-center mb-16 reveal">
        <div className="inline-flex items-center gap-2 hud-clip-sm bg-cyber-primary/10 border border-cyber-primary/30 px-4 py-1.5 mb-6">
          <span className="font-orbitron text-xs tracking-[0.2em] text-cyber-primary uppercase">
            System Protocol
          </span>
        </div>
        <h2
          data-testid="how-it-works-heading"
          className="font-orbitron font-semibold text-3xl sm:text-4xl text-cyber-text-primary uppercase tracking-wider mb-4"
        >
          The <span className="text-cyber-primary text-glow">3-Step</span> System
        </h2>
        <p className="font-rajdhani text-lg text-cyber-text-muted max-w-2xl mx-auto">
          A battle-tested protocol for destroying mental resistance and building unstoppable momentum.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 stagger-children relative" data-testid="steps-container">
        <div className="hidden md:block absolute top-1/2 left-[33%] right-[33%] h-px bg-gradient-to-r from-cyber-primary/40 via-cyber-primary/20 to-cyber-primary/40 -translate-y-1/2 z-0" />

        {steps.map((step, i) => (
          <div key={step.number} className="reveal relative z-10">
            <HUDCard data-testid={`step-card-${i}`}>
              <div className="absolute -top-4 -left-1 hud-clip-sm z-20 !pt-[30px] !pb-[6px] !pl-[16px] !pr-[16px] bg-cyber-primary">
                <span className="font-orbitron font-bold text-sm text-cyber-bg tracking-widest">
                  {step.number}
                </span>
              </div>

              <div className="pt-4">
                <div className="hud-clip-sm bg-cyber-primary/10 p-3 w-fit mb-5 icon-hover-spin">
                  <step.icon size={24} className="text-cyber-primary" />
                </div>

                <h3 className="font-orbitron font-semibold text-lg text-cyber-text-primary mb-3 tracking-wide uppercase">
                  {step.title}
                </h3>

                <p className="font-rajdhani text-base text-cyber-text-muted leading-relaxed mb-5">
                  {step.description}
                </p>

                <div className="hud-clip-sm bg-cyber-accent-dark border border-cyber-primary/10 px-3 py-2">
                  <span className="font-orbitron text-[10px] tracking-[0.2em] text-cyber-primary/60">
                    {step.detail}
                  </span>
                </div>
              </div>
            </HUDCard>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};
