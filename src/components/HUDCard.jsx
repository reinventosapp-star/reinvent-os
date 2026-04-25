import { cn } from "@/lib/utils";

export const HUDCard = ({ children, className, glowIntensity = "normal", ...props }) => {
  return (
    <div className={cn("relative group border-trace tilt-card", className)} {...props}>
      <div className="absolute inset-0 hud-clip bg-cyber-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ margin: "-2px" }} />

      <div className={cn(
        "relative hud-clip bg-cyber-surface border-l-2 border-t border-cyber-primary/30",
        "transition-all duration-300 p-6 md:p-8",
        "group-hover:border-cyber-primary/70",
        glowIntensity === "strong" && "hud-glow-strong",
        glowIntensity === "normal" && "hover:shadow-[0_0_20px_rgba(0,229,255,0.3)]",
        "group-hover:-translate-y-1"
      )}>
        <div className="absolute top-0 left-[12px] right-0 h-[2px] bg-gradient-to-r from-cyber-primary/60 via-cyber-primary/20 to-transparent" />
        <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-cyber-primary/60" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-cyber-primary/60" />
        <div className="absolute top-1/4 left-0 w-[2px] h-8 bg-cyber-primary/40" />
        <div className="absolute bottom-1/4 right-0 w-[2px] h-8 bg-cyber-primary/40" />

        {children}
      </div>
    </div>
  );
};

export const HUDCardMinimal = ({ children, className, ...props }) => {
  return (
    <div className={cn(
      "relative hud-clip-sm bg-cyber-surface/80 border-l border-cyber-primary/20 p-4",
      "transition-all duration-300 hover:border-cyber-primary/50",
      className
    )} {...props}>
      <div className="absolute top-0 left-[8px] right-0 h-px bg-cyber-primary/30" />
      {children}
    </div>
  );
};
