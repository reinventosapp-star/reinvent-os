"use client";

import { useEffect, useMemo, useState } from "react";

export const ParticleField = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: `${6 + Math.random() * 8}s`,
      delay: `${Math.random() * 5}s`,
      size: Math.random() > 0.7 ? 3 : 2,
    }));
  }, []);

  const dataStreams = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: `${10 + Math.random() * 80}%`,
      duration: `${5 + Math.random() * 6}s`,
      delay: `${Math.random() * 8}s`,
    }));
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            "--duration": p.duration,
            "--delay": p.delay,
          }}
        />
      ))}

      {dataStreams.map((s) => (
        <div
          key={`stream-${s.id}`}
          className="data-stream-line"
          style={{
            left: s.left,
            "--stream-duration": s.duration,
            "--stream-delay": s.delay,
          }}
        />
      ))}
    </div>
  );
};
