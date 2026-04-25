import { cn } from "@/lib/utils";

export const GlowButton = ({ children, variant = "primary", className, ...props }) => {
  const baseClasses = "relative inline-flex items-center justify-center font-orbitron font-bold uppercase tracking-[0.15em] transition-all duration-300 hud-clip-sm cursor-pointer";

  const variants = {
    primary: cn(
      baseClasses,
      "px-8 py-4 bg-cyber-primary/10 text-cyber-primary border border-cyber-primary",
      "hover:bg-cyber-primary hover:text-cyber-bg hover:shadow-[0_0_30px_rgba(0,229,255,0.6)]",
      "active:scale-[0.97]"
    ),
    ghost: cn(
      baseClasses,
      "px-8 py-4 bg-transparent text-cyber-primary/80 border border-cyber-primary/30",
      "hover:border-cyber-primary/70 hover:text-cyber-primary hover:shadow-[0_0_15px_rgba(0,229,255,0.3)]",
      "active:scale-[0.97]"
    ),
    small: cn(
      baseClasses,
      "px-5 py-2.5 text-sm bg-cyber-primary/10 text-cyber-primary border border-cyber-primary",
      "hover:bg-cyber-primary hover:text-cyber-bg hover:shadow-[0_0_20px_rgba(0,229,255,0.5)]",
      "active:scale-[0.97]"
    ),
  };

  return (
    <button className={cn(variants[variant], className)} {...props}>
      <span className="absolute top-0 left-[8px] right-[8px] h-px bg-cyber-primary/50" />
      {children}
    </button>
  );
};
