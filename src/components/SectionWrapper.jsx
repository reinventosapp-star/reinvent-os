"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export const SectionWrapper = ({ children, className, id }) => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const revealElements = entry.target.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");
            revealElements.forEach((el) => el.classList.add("visible"));
          }
        });
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={cn(
        "relative py-20 md:py-24 px-4 sm:px-6 lg:px-8",
        className
      )}
    >
      <div className="max-w-[1200px] mx-auto relative z-10">
        {children}
      </div>
    </section>
  );
};
