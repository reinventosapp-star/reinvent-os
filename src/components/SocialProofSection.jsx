import { SectionWrapper } from "./SectionWrapper";
import { HUDCard } from "./HUDCard";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Marcus Chen",
    role: "Entrepreneur",
    avatar: "https://images.unsplash.com/photo-1576558656222-ba66febe3dec?w=200&h=200&fit=crop&crop=face",
    stars: 5,
    quote: "ManifestFlow completely rewired my approach to goals. The gamification makes it addictive — I've maintained a 47-day streak and my income has doubled.",
    rank: "GRAND MANIFESTOR",
  },
  {
    name: "Alexa Rivera",
    role: "Creative Director",
    avatar: "https://images.pexels.com/photos/30004323/pexels-photo-30004323.jpeg?w=200&h=200&fit=crop&crop=face",
    stars: 5,
    quote: "I was skeptical about manifestation until I used this system. The daily quests broke through my mental blocks. I landed my dream job in 3 weeks.",
    rank: "ELITE OPERATOR",
  },
  {
    name: "Jordan Hayes",
    role: "Software Engineer",
    avatar: "https://images.pexels.com/photos/30004324/pexels-photo-30004324.jpeg?w=200&h=200&fit=crop&crop=face",
    stars: 5,
    quote: "The XP system and rank progression kept me accountable. For the first time, I actually stuck with my habits. My anxiety is gone and I feel unstoppable.",
    rank: "ADEPT RANK",
  },
];

export const SocialProofSection = () => {
  return (
    <SectionWrapper id="social-proof" className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-primary/[0.02] to-transparent" />

      <div className="text-center mb-16 reveal">
        <div className="inline-flex items-center gap-2 hud-clip-sm bg-cyber-primary/10 border border-cyber-primary/30 px-4 py-1.5 mb-6">
          <span className="font-orbitron text-xs tracking-[0.2em] text-cyber-primary uppercase">
            User Logs
          </span>
        </div>
        <h2
          data-testid="testimonials-heading"
          className="font-orbitron font-semibold text-3xl sm:text-4xl text-cyber-text-primary uppercase tracking-wider mb-4"
        >
          Player <span className="text-cyber-primary text-glow">Testimonials</span>
        </h2>
        <p className="font-rajdhani text-lg text-cyber-text-muted max-w-2xl mx-auto">
          Real results from real players who activated the ManifestFlow protocol.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 stagger-children" data-testid="testimonials-grid">
        {testimonials.map((t, i) => (
          <div key={t.name} className="reveal">
            <HUDCard data-testid={`testimonial-card-${i}`}>
              <div className="flex items-center gap-4 mb-5">
                <div className="relative w-12 h-12 shrink-0">
                  <div className="absolute inset-0 hud-clip-sm bg-cyber-primary/30" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="relative w-full h-full hud-clip-sm object-cover"
                    style={{ margin: "1px" }}
                  />
                </div>
                <div>
                  <div className="font-orbitron text-sm text-cyber-text-primary tracking-wider">
                    {t.name}
                  </div>
                  <div className="font-rajdhani text-sm text-cyber-text-muted">
                    {t.role}
                  </div>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} size={14} className="text-cyber-primary fill-cyber-primary" />
                ))}
              </div>

              <p className="font-rajdhani text-base text-cyber-text-muted leading-relaxed mb-5 italic">
                "{t.quote}"
              </p>

              <div className="hud-clip-sm bg-cyber-accent-dark border border-cyber-primary/15 px-3 py-1.5 inline-block">
                <span className="font-orbitron text-[10px] tracking-[0.2em] text-cyber-primary/70">
                  {t.rank}
                </span>
              </div>
            </HUDCard>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};
