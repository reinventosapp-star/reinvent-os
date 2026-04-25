import { SectionWrapper } from "./SectionWrapper";
import { X, Check } from "lucide-react";

const rows = [
  { without: "Random motivation that fades", with: "Systematic daily execution" },
  { without: "Inconsistent habit tracking", with: "XP-driven quest system" },
  { without: "No data, no feedback loop", with: "Real-time analytics & streaks" },
  { without: "Limiting beliefs on loop", with: "Neural reprogramming protocol" },
  { without: "Generic advice for everyone", with: "AI-curated to your patterns" },
  { without: "3% long-term success rate", with: "94% sustained transformation" },
];

export const ComparisonSection = () => (
  <SectionWrapper id="comparison">
    <div className="text-center mb-16 reveal">
      <div className="inline-flex items-center gap-2 hud-clip-sm bg-cyber-primary/10 border border-cyber-primary/30 px-4 py-1.5 mb-6">
        <span className="font-orbitron text-xs tracking-[0.2em] text-cyber-primary uppercase">
          System Diff
        </span>
      </div>
      <h2 className="font-orbitron font-semibold text-3xl sm:text-4xl text-cyber-text-primary uppercase tracking-wider mb-4">
        Before <span className="text-red-400">VS</span> After{" "}
        <span className="text-cyber-primary text-glow">Protocol</span>
      </h2>
      <p className="font-rajdhani text-lg text-cyber-text-muted max-w-2xl mx-auto">
        The difference between wishful thinking and a system that executes.
      </p>
    </div>

    <div className="max-w-5xl mx-auto reveal">
      <div className="grid grid-cols-2 hud-clip border border-cyber-primary/30 overflow-hidden">
        <div className="bg-red-500/5 border-r border-cyber-primary/20 px-5 md:px-6 py-5">
          <div className="flex items-center gap-2">
            <X size={18} className="text-red-400" />
            <span className="font-orbitron text-xs tracking-[0.25em] text-red-400 uppercase">
              Without Protocol
            </span>
          </div>
        </div>
        <div className="bg-cyber-primary/5 px-5 md:px-6 py-5">
          <div className="flex items-center gap-2">
            <Check size={18} className="text-cyber-primary" />
            <span className="font-orbitron text-xs tracking-[0.25em] text-cyber-primary uppercase">
              With Protocol
            </span>
          </div>
        </div>

        {rows.map((r, i) => (
          <div key={i} className="contents">
            <div className="border-t border-cyber-primary/15 border-r px-5 md:px-6 py-5 bg-red-500/[0.02]">
              <div className="flex items-start gap-3">
                <X size={16} className="text-red-400/70 shrink-0 mt-0.5" />
                <span className="font-rajdhani text-base text-cyber-text-muted line-through decoration-red-400/40">
                  {r.without}
                </span>
              </div>
            </div>
            <div className="border-t border-cyber-primary/15 px-5 md:px-6 py-5">
              <div className="flex items-start gap-3">
                <Check size={16} className="text-cyber-primary shrink-0 mt-0.5" />
                <span className="font-rajdhani text-base text-cyber-text-primary">
                  {r.with}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </SectionWrapper>
);
