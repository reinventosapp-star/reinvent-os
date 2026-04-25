"use client";

import { useState } from "react";
import { SectionWrapper } from "./SectionWrapper";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What is REINVENT OS?",
    a: "A gamified system for daily habit formation and mindset transformation. Quests, XP, streaks, and analytics — built on behavioral science, delivered as a protocol.",
  },
  {
    q: "Is this actually science-based?",
    a: "Yes. The framework is built on habit-stacking (James Clear), implementation intentions (Peter Gollwitzer), and dopamine-driven reward loops. Every feature ties to published research.",
  },
  {
    q: "How long before I see results?",
    a: "Most operators report measurable mindset shifts in 7-14 days. Visible life changes typically begin at the 30-day mark. The 94% success rate is measured at 90 days.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Cancel with one click. No phone calls, no retention tactics. Your streak data stays available for 90 days after cancellation in case you come back.",
  },
  {
    q: "Do you offer refunds?",
    a: "30-day no-questions-asked refund on any paid tier. If the protocol doesn't click, you get your money back — no forms, no calls.",
  },
  {
    q: "What if I miss a day?",
    a: "Everyone does. The system has grace days built in — miss one day without breaking your streak. Operative tier includes streak recovery tokens for longer absences.",
  },
  {
    q: "Is my data private?",
    a: "End-to-end encrypted. We never sell data, never share with third parties, and you can export or delete everything at any time from the dashboard.",
  },
];

export const FAQSection = () => {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <SectionWrapper id="faq">
      <div className="text-center mb-16 reveal">
        <div className="inline-flex items-center gap-2 hud-clip-sm bg-cyber-primary/10 border border-cyber-primary/30 px-4 py-1.5 mb-6">
          <span className="font-orbitron text-xs tracking-[0.2em] text-cyber-primary uppercase">
            Protocol Queries
          </span>
        </div>
        <h2 className="font-orbitron font-semibold text-3xl sm:text-4xl text-cyber-text-primary uppercase tracking-wider mb-4">
          Frequently <span className="text-cyber-primary text-glow">Asked</span>
        </h2>
        <p className="font-rajdhani text-lg text-cyber-text-muted max-w-2xl mx-auto">
          Everything you need to know before initializing.
        </p>
      </div>

      <div className="max-w-3xl mx-auto reveal space-y-3">
        {faqs.map((faq, i) => {
          const open = openIdx === i;
          return (
            <div
              key={i}
              className={`hud-clip-sm border transition-colors duration-300 ${
                open
                  ? "border-cyber-primary/60 bg-cyber-primary/5 shadow-[0_0_20px_rgba(0,229,255,0.15)]"
                  : "border-cyber-primary/20 bg-cyber-surface/60 hover:border-cyber-primary/40"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIdx(open ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                aria-expanded={open}
              >
                <span className="font-orbitron text-sm tracking-wider text-cyber-text-primary uppercase">
                  <span className="text-cyber-primary/70 mr-3">{String(i + 1).padStart(2, "0")}</span>
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-cyber-primary transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden">
                  <div className="px-5 pb-5 font-rajdhani text-base text-cyber-text-muted leading-relaxed border-t border-cyber-primary/10 pt-4">
                    {faq.a}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
};
