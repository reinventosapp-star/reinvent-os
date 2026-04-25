"use client";

import { useState, useEffect } from "react";
import { GlowButton } from "./GlowButton";
import { Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "PROBLEM", href: "#problem" },
    { label: "SYSTEM", href: "#how-it-works" },
    { label: "FEATURES", href: "#features" },
    { label: "PRICING", href: "#pricing" },
  ];

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cyber-bg/90 backdrop-blur-xl border-b border-cyber-primary/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between">
        <a
          href="/"
          data-testid="navbar-logo"
          className="font-orbitron uppercase glitch-hover font-bold text-xl md:text-2xl tracking-[0.15em] !my-[6px] !pt-[4px] !pb-[4px] !pr-[9px] text-cyber-primary text-glow"
          data-text="REINVENTOS"
        >
          REINVENTOS
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              data-testid={`nav-link-${link.label.toLowerCase()}`}
              className="font-orbitron hover:text-cyber-primary transition-colors duration-300 uppercase hover-scan text-xs tracking-[0.2em] !my-[30px] text-cyber-text-muted"
            >
              {link.label}
            </a>
          ))}
          <GlowButton
            variant="small"
            data-testid="nav-cta-button"
            onClick={() => router.push("/login")}
            className="relative inline-flex items-center justify-center font-orbitron uppercase transition-all duration-300 hud-clip-sm cursor-pointer border border-cyber-primary hover:bg-cyber-primary hover:text-cyber-bg hover:shadow-[0_0_20px_rgba(0,229,255,0.5)] active:scale-[0.97] font-bold tracking-[0.15em] text-sm !pb-[5px] text-cyber-primary bg-cyber-primary/10"
          >
            Start Now
          </GlowButton>
        </div>

        <button
          data-testid="mobile-menu-toggle"
          className="md:hidden text-cyber-primary p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div data-testid="mobile-menu" className="md:hidden bg-cyber-bg/95 backdrop-blur-xl border-t border-cyber-primary/20 px-4 pb-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 font-orbitron text-sm tracking-[0.15em] text-cyber-text-muted hover:text-cyber-primary transition-colors uppercase"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <GlowButton
              variant="small"
              data-testid="mobile-nav-cta"
              onClick={() => {
                setMobileOpen(false);
                router.push("/login");
              }}
            >
              Start Now
            </GlowButton>
          </div>
        </div>
      )}
    </nav>
  );
};
