"use client";

import { useEffect, useRef, useState } from "react";
import { SectionWrapper } from "./SectionWrapper";

const lines = [
  { prompt: "$ ", text: "reinvent init --mode=protocol", type: "cmd" },
  { text: "[SYSTEM] Calibrating neural pathways...", type: "sys" },
  { text: "[SYSTEM] Mapping manifestation targets...", type: "sys" },
  { text: "[OK] Protocol activated for alex@reinventos", type: "ok" },
  { text: "", type: "blank" },
  { prompt: "$ ", text: "reinvent quest deploy --type=daily", type: "cmd" },
  { text: "[QUEST] Morning ritual deployed", type: "quest" },
  { text: "[QUEST] Affirmation sequence loaded", type: "quest" },
  { text: "[REWARD] +250 XP available", type: "ok" },
  { text: "", type: "blank" },
  { prompt: "$ ", text: "reinvent status", type: "cmd" },
  { text: "├── Streak: 47 days", type: "tree" },
  { text: "├── Rank: ADEPT", type: "tree" },
  { text: "├── XP: 12,450 / 15,000", type: "tree" },
  { text: "└── Next Rank: MANIFESTOR", type: "tree" },
];

const colorFor = (type) => {
  switch (type) {
    case "cmd":
      return "text-cyber-primary";
    case "sys":
      return "text-cyber-text-muted";
    case "ok":
      return "text-emerald-400";
    case "quest":
      return "text-cyan-300";
    case "tree":
      return "text-cyber-text-muted";
    default:
      return "text-cyber-text-muted";
  }
};

export const TerminalSection = () => {
  const [visibleLines, setVisibleLines] = useState([]);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let idx = 0;
    let timer;
    const push = () => {
      if (idx >= lines.length) return;
      const line = lines[idx];
      setVisibleLines((prev) => [...prev, line]);
      idx++;
      const delay = line.type === "cmd" ? 700 : line.type === "blank" ? 200 : 320;
      timer = setTimeout(push, delay);
    };
    push();
    return () => clearTimeout(timer);
  }, [started]);

  return (
    <SectionWrapper id="terminal">
      <div ref={ref} className="text-center mb-12 reveal">
        <div className="inline-flex items-center gap-2 hud-clip-sm bg-cyber-primary/10 border border-cyber-primary/30 px-4 py-1.5 mb-6">
          <span className="font-orbitron text-xs tracking-[0.2em] text-cyber-primary uppercase">
            Command Interface
          </span>
        </div>
        <h2 className="font-orbitron font-semibold text-3xl sm:text-4xl text-cyber-text-primary uppercase tracking-wider mb-4">
          Protocol <span className="text-cyber-primary text-glow">Live</span>
        </h2>
        <p className="font-rajdhani text-lg text-cyber-text-muted max-w-2xl mx-auto">
          Watch the system execute in real-time. This is what happens when you initialize.
        </p>
      </div>

      <div className="max-w-4xl mx-auto reveal">
        <div className="relative hud-clip bg-[#020a12] border border-cyber-primary/30 shadow-[0_0_40px_rgba(0,229,255,0.15)]">
          <div className="flex items-center gap-2 px-5 py-3 border-b border-cyber-primary/20 bg-cyber-accent-dark/60">
            <div className="flex gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
            </div>
            <span className="font-orbitron text-[10px] tracking-[0.25em] text-cyber-text-muted uppercase ml-3">
              reinvent ~ protocol shell
            </span>
            <span className="ml-auto font-orbitron text-[10px] text-cyber-primary/80 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-primary animate-pulse" />
              LIVE
            </span>
          </div>

          <div className="p-6 font-mono text-sm leading-relaxed min-h-[380px]">
            {visibleLines.map((line, i) => (
              <div key={i} className={colorFor(line.type)}>
                {line.prompt && <span className="text-cyber-primary/70">{line.prompt}</span>}
                {line.text || " "}
              </div>
            ))}
            {started && visibleLines.length < lines.length && (
              <span className="inline-block w-2 h-4 bg-cyber-primary animate-pulse align-middle" />
            )}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
