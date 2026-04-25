import { SectionWrapper } from "./SectionWrapper";
import { HUDCard } from "./HUDCard";
import { Brain, Zap, Target, BookOpen, Star, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Mindset Reprogramming",
    description: "AI-curated affirmations and belief-shifting exercises that target your specific limiting patterns.",
  },
  {
    icon: Zap,
    title: "Daily Action Quests",
    description: "Micro-missions that build momentum. Each quest is designed to create neural pathways for wealth and abundance.",
  },
  {
    icon: Target,
    title: "Goal Tracking System",
    description: "Set manifestation targets and watch progress in real-time. Visual feedback loops that keep you locked in.",
  },
  {
    icon: BookOpen,
    title: "Manifestation Journal and reflection",
    description: "Structured journaling prompts powered by proven psychological frameworks. Write your reality into existence.",
  },
  {
    icon: Star,
    title: "XP & Rank System",
    description: "Earn experience points for every completed quest. Climb ranks from Initiate to Grand Manifestor. Compete globally.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Track consistency streaks, habit completion rates, and mindset score trends. Data-driven manifestation.",
  },
];

export const FeaturesSection = () => {
  return (
    <SectionWrapper id="features">
      <div className="text-center mb-16 reveal">
        <div className="inline-flex items-center gap-2 hud-clip-sm bg-cyber-primary/10 border border-cyber-primary/30 px-4 py-1.5 mb-6">
          <span className="font-orbitron text-xs tracking-[0.2em] text-cyber-primary uppercase">
            System Modules
          </span>
        </div>
        <h2
          data-testid="features-heading"
          className="font-orbitron font-semibold text-3xl sm:text-4xl text-cyber-text-primary uppercase tracking-wider mb-4"
        >
          Full <span className="text-cyber-primary text-glow">Arsenal</span>
        </h2>
        <p className="font-rajdhani text-lg text-cyber-text-muted max-w-2xl mx-auto">
          Every tool you need to demolish mental resistance and build an unstoppable  mindset.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children" data-testid="features-grid">
        {features.map((feature, i) => (
          <div key={feature.title} className="reveal">
            <HUDCard data-testid={`feature-card-${i}`}>
              <div className="flex items-start gap-4">
                <div className="hud-clip-sm bg-cyber-primary/10 p-3 shrink-0 icon-hover-spin">
                  <feature.icon size={22} className="text-cyber-primary transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div>
                  <h3 className="font-orbitron uppercase !font-semibold !text-sm !text-center mb-2 text-cyber-text-primary">
                    {feature.title}
                  </h3>
                  <p className="font-rajdhani text-base text-cyber-text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>

              <div className="flex gap-1 mt-5">
                <div className="h-px flex-1 bg-cyber-primary/30" />
                <div className="h-px w-4 bg-cyber-primary/60" />
                <div className="h-px w-2 bg-cyber-primary/40" />
              </div>
            </HUDCard>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};
