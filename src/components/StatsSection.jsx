"use client";

import { SectionWrapper } from "./SectionWrapper";
import { HUDCard } from "./HUDCard";
import { Users, Zap, TrendingUp, Award } from "lucide-react";
import { useCountUp } from "@/hooks/useAnimations";

const stats = [
  { icon: Users, label: "Active Operators", value: 12847, suffix: "", pct: 82 },
  { icon: Zap, label: "Quests Completed", value: 847000, suffix: "+", pct: 94 },
  { icon: TrendingUp, label: "Avg. XP / Week", value: 3250, suffix: "", pct: 68 },
  { icon: Award, label: "Grand Manifestors", value: 142, suffix: "", pct: 12 },
];

const StatCard = ({ stat }) => {
  const { count, ref, started } = useCountUp(stat.value, 2000);
  return (
    <div ref={ref} className="reveal">
      <HUDCard>
        <div className="flex items-center gap-3 mb-4">
          <div className="hud-clip-sm bg-cyber-primary/10 p-2.5 icon-hover-spin">
            <stat.icon size={18} className="text-cyber-primary" />
          </div>
          <span className="font-orbitron text-[10px] tracking-[0.2em] text-cyber-text-muted uppercase">
            {stat.label}
          </span>
        </div>
        <div className="font-orbitron text-4xl font-bold text-cyber-primary text-glow mb-4">
          {count.toLocaleString()}
          {stat.suffix}
        </div>
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-orbitron text-[9px] tracking-[0.25em] text-cyber-text-muted uppercase">
            Load
          </span>
          <span className="font-orbitron text-[10px] text-cyber-primary">{stat.pct}%</span>
        </div>
        <div className="h-1 bg-cyber-accent-dark hud-clip-sm overflow-hidden">
          <div
            className="h-full bg-cyber-primary"
            style={{
              width: started ? `${stat.pct}%` : "0%",
              transition: "width 2s ease-out",
              boxShadow: "0 0 8px rgba(0,229,255,0.6)",
            }}
          />
        </div>
      </HUDCard>
    </div>
  );
};

export const StatsSection = () => (
  <SectionWrapper id="stats">
    <div className="text-center mb-16 reveal">
      <div className="inline-flex items-center gap-2 hud-clip-sm bg-cyber-primary/10 border border-cyber-primary/30 px-4 py-1.5 mb-6">
        <span className="w-2 h-2 bg-cyber-primary animate-pulse" />
        <span className="font-orbitron text-xs tracking-[0.2em] text-cyber-primary uppercase">
          Live Metrics
        </span>
      </div>
      <h2 className="font-orbitron font-semibold text-3xl sm:text-4xl text-cyber-text-primary uppercase tracking-wider mb-4">
        System <span className="text-cyber-primary text-glow">Performance</span>
      </h2>
      <p className="font-rajdhani text-lg text-cyber-text-muted max-w-2xl mx-auto">
        Real-time data from the protocol grid. Updated every second.
      </p>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
      {stats.map((s) => (
        <StatCard key={s.label} stat={s} />
      ))}
    </div>
  </SectionWrapper>
);
