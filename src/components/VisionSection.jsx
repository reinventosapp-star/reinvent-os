"use client";

import { useEffect, useRef } from "react";
import { SectionWrapper } from "./SectionWrapper";

const quests = [
  { title: "Cold exposure — 3 min", meta: "BODY · 06:12 · DONE", xp: "+40 XP", done: true },
  { title: "Deep work block — 90 min", meta: "CRAFT · 07:30 · DONE", xp: "+120 XP", done: true },
  { title: "No-phone morning window", meta: "MINDSET · 09:15 · DONE", xp: "+60 XP", done: true },
  { title: "Log income + friction points", meta: "WEALTH · DUE 18:00", xp: "+80 XP", done: false },
  { title: "Train — resistance protocol B", meta: "BODY · DUE 19:30", xp: "+100 XP", done: false },
  { title: "Review + ship (one thing)", meta: "CRAFT · DUE 21:00", xp: "+80 XP", done: false },
];

const sidebarItems = [
  { group: "Protocol", items: [
    { icon: "◆", label: "Today", active: true },
    { icon: "▤", label: "Quests" },
    { icon: "◎", label: "Streaks" },
    { icon: "▲", label: "Analytics" },
  ]},
  { group: "Systems", items: [
    { icon: "◇", label: "Mindset" },
    { icon: "$", label: "Wealth" },
    { icon: "✦", label: "Body" },
    { icon: "❖", label: "Craft" },
  ]},
];

export const VisionSection = () => {
  const deviceRef = useRef(null);

  useEffect(() => {
    const device = deviceRef.current;
    if (!device) return;

    const updateTilt = () => {
      const rect = device.getBoundingClientRect();
      const vh = window.innerHeight;
      const center = rect.top + rect.height / 2;
      const delta = (center - vh / 2) / vh;
      const clamped = Math.max(-0.5, Math.min(0.5, delta));
      const rx = 8 + clamped * 14;
      const ry = -8 + clamped * 6;
      device.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(1deg)`;
    };

    window.addEventListener("scroll", updateTilt, { passive: true });
    window.addEventListener("resize", updateTilt);
    updateTilt();

    return () => {
      window.removeEventListener("scroll", updateTilt);
      window.removeEventListener("resize", updateTilt);
    };
  }, []);

  return (
    <SectionWrapper id="vision">
      <div className="text-center mb-12 reveal">
        <div className="inline-flex items-center gap-2 hud-clip-sm bg-cyber-primary/10 border border-cyber-primary/30 px-4 py-1.5 mb-6">
          <span className="font-orbitron text-xs tracking-[0.2em] text-cyber-primary uppercase">
            Interface // 03
          </span>
        </div>
        <h2 className="font-orbitron font-semibold text-3xl sm:text-4xl text-cyber-text-primary uppercase tracking-wider mb-4">
          The System <span className="text-cyber-primary text-glow">Vision</span>
        </h2>
        <p className="font-rajdhani text-lg text-cyber-text-muted max-w-2xl mx-auto">
          This is what your daily protocol looks like — quests, XP, streak, momentum. All in one cockpit.
        </p>
      </div>

      <div
        className="reveal relative mx-auto"
        style={{ perspective: "2200px", paddingTop: "40px", paddingBottom: "40px" }}
      >
        <div
          ref={deviceRef}
          className="relative w-full max-w-[980px] mx-auto"
          style={{
            transform: "rotateX(8deg) rotateY(-8deg) rotateZ(1deg)",
            transformStyle: "preserve-3d",
            transition: "transform 0.3s ease-out",
            willChange: "transform",
          }}
        >
          <div
            className="relative bg-[linear-gradient(180deg,#0a1019,#050709)] border border-cyber-primary/25 rounded-xl overflow-hidden"
            style={{
              boxShadow:
                "0 60px 120px rgba(0,0,0,0.7), 0 0 120px rgba(0,229,255,0.15), inset 0 0 0 1px rgba(255,255,255,0.03)",
            }}
          >
            {/* Titlebar */}
            <div className="flex items-center gap-3 px-4 py-3 bg-black/40 border-b border-cyber-primary/15 font-mono text-[11px] text-cyber-text-muted">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <span className="flex-1 text-center">reinvent.os — Daily Protocol // Today</span>
              <span className="text-cyber-primary flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-primary animate-pulse" />
                LIVE
              </span>
            </div>

            {/* Body */}
            <div className="grid grid-cols-[160px_1fr_200px] md:grid-cols-[200px_1fr_240px] min-h-[460px]">
              {/* Sidebar */}
              <div className="border-r border-cyber-primary/15 py-4 px-3 bg-black/20 hidden md:block">
                {sidebarItems.map((group) => (
                  <div key={group.group}>
                    <div className="font-mono text-[9px] tracking-[0.2em] text-cyber-text-muted/70 uppercase mb-2 mt-4 first:mt-0 px-1">
                      {group.group}
                    </div>
                    {group.items.map((it) => (
                      <div
                        key={it.label}
                        className={`flex items-center gap-2.5 px-2.5 py-2 rounded-md font-mono text-xs mb-0.5 ${
                          it.active
                            ? "bg-cyber-primary/10 text-cyber-primary border border-cyber-primary/30"
                            : "text-cyber-text-muted/80"
                        }`}
                      >
                        <span className="w-3.5 h-3.5 border border-current rounded-sm grid place-items-center text-[9px]">
                          {it.icon}
                        </span>
                        <span>{it.label}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              {/* Main */}
              <div
                className="px-4 md:px-6 py-5"
                style={{ background: "radial-gradient(circle at 20% 0%, rgba(0,229,255,0.06), transparent 50%)" }}
              >
                <h4 className="font-orbitron text-lg text-cyber-text-primary mb-1">Daily Protocol</h4>
                <div className="font-mono text-[11px] text-cyber-text-muted/80 mb-5">
                  &gt; 4 of 6 quests complete · +340 XP today
                </div>
                <div className="space-y-2">
                  {quests.map((q) => (
                    <div
                      key={q.title}
                      className={`border border-cyber-primary/15 rounded-lg px-3.5 py-3 bg-[#0d141e]/60 flex items-center gap-3 ${
                        q.done ? "opacity-50" : ""
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div
                          className={`text-[13px] font-medium text-cyber-text-primary ${
                            q.done ? "line-through" : ""
                          }`}
                        >
                          {q.title}
                        </div>
                        <div className="font-mono text-[9px] tracking-[0.14em] text-cyber-text-muted/70 uppercase mt-0.5">
                          {q.meta}
                        </div>
                      </div>
                      <div className="font-mono text-[10px] text-cyber-primary px-2.5 py-1 border border-cyber-primary/30 rounded-full bg-cyber-primary/10 shrink-0">
                        {q.xp}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Aside */}
              <div className="border-l border-cyber-primary/15 py-5 px-4 bg-black/30 hidden md:block">
                {/* Level pod */}
                <div className="border border-cyber-primary/30 rounded-xl px-4 py-4 bg-cyber-primary/5 mb-5 text-center">
                  <div className="font-mono text-4xl font-semibold text-cyber-primary leading-none tracking-tighter">
                    26
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.24em] text-cyber-text-muted/70 mt-1.5 uppercase">
                    Operator Level
                  </div>
                  <div className="h-1.5 rounded-full bg-cyber-primary/10 overflow-hidden my-2.5">
                    <div
                      className="h-full bg-cyber-primary"
                      style={{
                        width: "68%",
                        boxShadow: "0 0 10px rgba(0,229,255,0.7)",
                      }}
                    />
                  </div>
                  <div className="font-mono text-[10px] text-cyber-text-muted/80 flex justify-between">
                    <span>17,420 XP</span>
                    <span>25,600</span>
                  </div>
                </div>

                {/* Streak */}
                <div className="font-mono text-[9px] tracking-[0.2em] text-cyber-text-muted/70 uppercase mb-2">
                  Streak · 38 days
                </div>
                <div className="grid grid-cols-7 gap-1 mb-5">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <span
                      key={i}
                      className="aspect-square border border-cyber-primary bg-cyber-primary rounded-sm"
                      style={{ boxShadow: "0 0 6px rgba(0,229,255,0.5)" }}
                    />
                  ))}
                </div>

                {/* Momentum chart */}
                <div className="font-mono text-[9px] tracking-[0.2em] text-cyber-text-muted/70 uppercase mb-2">
                  Momentum
                </div>
                <svg viewBox="0 0 220 70" className="w-full h-auto">
                  <defs>
                    <linearGradient id="momentum-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#00e5ff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,58 L15,50 L30,54 L45,42 L60,46 L75,34 L90,30 L105,36 L120,24 L135,28 L150,18 L165,22 L180,12 L195,16 L210,6 L220,8 L220,70 L0,70 Z"
                    fill="url(#momentum-grad)"
                  />
                  <polyline
                    points="0,58 15,50 30,54 45,42 60,46 75,34 90,30 105,36 120,24 135,28 150,18 165,22 180,12 195,16 210,6 220,8"
                    fill="none"
                    stroke="#00e5ff"
                    strokeWidth="1.5"
                  />
                </svg>
                <div className="font-mono text-[10px] text-cyber-primary mt-1">
                  ↑ +23% vs last cycle
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
