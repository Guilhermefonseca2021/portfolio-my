"use client";

import { useRef } from "react";

/**
 * Highlight de superfície discreto que segue o mouse
 * nos cards. Os elementos recortados flutuantes saíram em
 * 2026-12-25: as seções usam cenas completas integradas ao fundo.
 */

export function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      className={`group/spot relative ${className}`}
    >
      {/* Highlight neutro seguindo o cursor (sem glow colorido) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(340px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgb(139 61 255 / 0.07), transparent 68%)",
        }}
      />
      {children}
    </div>
  );
}
