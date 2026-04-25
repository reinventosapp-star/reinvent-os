export const SectionDivider = () => (
  <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
    <div className="relative h-px overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyber-primary/30 to-transparent" />
      <div className="absolute top-0 left-0 h-full w-32 bg-gradient-to-r from-transparent via-cyber-primary to-transparent animate-[divider-scan_5s_linear_infinite]" />
    </div>
    <div className="flex items-center justify-center gap-3 mt-2">
      <div className="w-1 h-1 bg-cyber-primary/40 rotate-45" />
      <div className="w-1.5 h-1.5 bg-cyber-primary/70 rotate-45" />
      <div className="w-1 h-1 bg-cyber-primary/40 rotate-45" />
    </div>
  </div>
);
