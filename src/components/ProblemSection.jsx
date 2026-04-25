import { SectionWrapper } from "./SectionWrapper";
import { HUDCard } from "./HUDCard";
import { AlertTriangle, BrainCircuit, Timer } from "lucide-react";

const problems = [
  {
    icon: BrainCircuit,
    title: "Mental Resistance",
    description: "Your mind fights every attempt to change. Limiting beliefs, self-doubt, and fear create an invisible wall between you and your goals.",
    status: "THREAT_LEVEL: HIGH",
  },
  {
    icon: Timer,
    title: "Inconsistency",
    description: "You start strong but fade within weeks. Without a system, motivation dies and old patterns take over. The cycle repeats.",
    status: "THREAT_LEVEL: CRITICAL",
  },
  {
    icon: AlertTriangle,
    title: "No Clear System",
    description: "Random affirmations and sporadic journaling don't work. You need a structured protocol designed for real behavioral change.",
    status: "THREAT_LEVEL: SEVERE",
  },
];

export const ProblemSection = () => {
  return (
    <SectionWrapper id="problem">
      <div className="text-center mb-16 reveal">
        <div className="inline-flex items-center gap-2 hud-clip-sm bg-red-500/10 border border-red-500/30 px-4 py-1.5 mb-6">
          <AlertTriangle size={14} className="text-red-400" />
          <span className="font-orbitron text-xs tracking-[0.2em] text-red-400 uppercase">
            System Warning
          </span>
        </div>
        <h2
          data-testid="problem-heading"
          className="font-orbitron font-semibold text-3xl sm:text-4xl text-cyber-text-primary uppercase tracking-wider mb-4"
        >
          Why <span className="text-red-400">97%</span> Fail
        </h2>
        <p className="font-rajdhani text-lg text-cyber-text-muted max-w-2xl mx-auto">
          Most people never manifest their dream life because they're fighting invisible enemies without the right weapons.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 stagger-children" data-testid="problem-cards">
        {problems.map((problem, i) => (
          <div key={problem.title} className="reveal">
            <HUDCard data-testid={`problem-card-${i}`}>
              <div className="absolute left-0 top-[12px] bottom-[12px] w-1 bg-gradient-to-b from-red-500/80 via-red-400/40 to-transparent" />

              <div className="pl-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="hud-clip-sm bg-red-500/15 p-2.5 icon-hover-spin">
                    <problem.icon size={20} className="text-red-400 transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <span className="font-orbitron text-[10px] tracking-[0.2em] text-red-400/80 uppercase">
                    {problem.status}
                  </span>
                </div>

                <h3 className="font-orbitron font-semibold text-lg text-cyber-text-primary mb-3 tracking-wide uppercase">
                  {problem.title}
                </h3>

                <p className="font-rajdhani text-base text-cyber-text-muted leading-relaxed">
                  {problem.description}
                </p>
              </div>
            </HUDCard>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};
