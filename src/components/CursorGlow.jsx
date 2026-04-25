"use client";

import { useEffect, useRef, useState } from "react";

export const CursorGlow = () => {
  const ref = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);

    const el = ref.current;
    if (!el) return;

    const handleMove = (e) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };
    const handleLeave = () => {
      el.style.opacity = "0";
    };
    const handleEnter = () => {
      el.style.opacity = "1";
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseleave", handleLeave);
    window.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("mouseenter", handleEnter);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="cursor-glow"
      style={{
        position: "fixed",
        width: "520px",
        height: "520px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,229,255,0.14), transparent 60%)",
        pointerEvents: "none",
        zIndex: 3,
        transform: "translate(-50%, -50%)",
        transition: "opacity 0.3s",
        mixBlendMode: "screen",
        left: "-500px",
        top: "-500px",
        opacity: 1,
      }}
    />
  );
};
