const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Changelog", href: "#" },
    { label: "Roadmap", href: "#" },
  ],
  resources: [
    { label: "Documentation", href: "#" },
    { label: "Community", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Support", href: "#" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ],
};

export const Footer = () => {
  return (
    <footer data-testid="footer" className="relative border-t border-cyber-primary/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="font-orbitron font-bold text-xl text-cyber-primary text-glow tracking-[0.15em] uppercase mb-4">
              REINVENT OS
            </div>
            <p className="font-rajdhani text-sm text-cyber-text-muted leading-relaxed mb-6">
              A system that helps you overcome mental resistance and take action every day.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-400 animate-pulse" />
              <span className="font-orbitron text-[10px] tracking-[0.2em] text-cyber-text-muted uppercase">
                All Systems Operational
              </span>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-orbitron text-xs tracking-[0.2em] text-cyber-primary/70 uppercase mb-5">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-rajdhani text-sm text-cyber-text-muted hover:text-cyber-primary transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4 my-10">
          <div className="h-px flex-1 bg-cyber-primary/10" />
          <div className="w-1.5 h-1.5 bg-cyber-primary/30 rotate-45" />
          <div className="h-px flex-1 bg-cyber-primary/10" />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-rajdhani text-sm text-cyber-text-muted/50">
            &copy; 2025 ManifestFlow. All rights reserved.
          </span>
          <span className="font-orbitron text-[10px] tracking-[0.2em] text-cyber-primary/30 uppercase">
            v2.4.1 // Build #4891
          </span>
        </div>
      </div>
    </footer>
  );
};
