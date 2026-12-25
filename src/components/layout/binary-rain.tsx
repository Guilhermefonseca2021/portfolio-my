"use client";

import { useEffect, useRef } from "react";

type BinaryRainProps = {
  className?: string;
  /** Multiplicador de densidade das colunas (1 = padrão contido). */
  density?: number;
};

/**
 * Chuva de binários animada CONTIDA no elemento pai: o canvas ocupa
 * só a área onde é montado (cena dos monitores no Sobre e faixa do
 * rei no CTA), nunca a página inteira. Sutil, pausada fora da tela
 * ou com a aba escondida e estática com prefers-reduced-motion.
 */
export default function BinaryRain({
  className = "",
  density = 1,
}: BinaryRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const FONT_SIZE = 14;
    const COLUMN_GAP = Math.max(24, 38 / density);
    const ROW_GAP = 20;

    type Drop = {
      x: number;
      y: number;
      speed: number;
      length: number;
      seed: number;
    };

    let width = 0;
    let height = 0;
    let drops: Drop[] = [];
    let raf = 0;
    let lastTime = 0;
    let visible = false;
    let pageVisible = !document.hidden;

    const isLight = () =>
      document.documentElement.classList.contains("light");

    const charAt = (seed: number, row: number) => {
      const n = Math.sin(seed * 127.1 + row * 311.7) * 43758.5453;
      return n - Math.floor(n) > 0.5 ? "1" : "0";
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const columns = Math.ceil(width / COLUMN_GAP);
      drops = Array.from({ length: columns }, (_, i) => ({
        x: i * COLUMN_GAP + COLUMN_GAP / 2,
        y: Math.random() * (height + 320) - 160,
        speed: 34 + Math.random() * 48,
        length: 5 + Math.floor(Math.random() * 7),
        seed: i + 1,
      }));
      if (reducedMotion) draw(0);
    };

    const draw = (advanceSeconds: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = `${FONT_SIZE}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      const light = isLight();
      const headAlpha = light ? 0.07 : 0.2;
      const trailAlpha = light ? 0.04 : 0.1;

      for (const drop of drops) {
        drop.y += drop.speed * advanceSeconds;
        if (drop.y - drop.length * ROW_GAP > height) {
          drop.y = -Math.random() * 180;
          drop.speed = 34 + Math.random() * 48;
          drop.length = 5 + Math.floor(Math.random() * 7);
        }
        const headRow = Math.floor(drop.y / ROW_GAP);
        for (let i = 0; i < drop.length; i++) {
          const y = drop.y - i * ROW_GAP;
          if (y < -ROW_GAP || y > height + ROW_GAP) continue;
          const fade = 1 - i / drop.length;
          ctx.fillStyle =
            i === 0
              ? `rgba(196, 165, 255, ${headAlpha})`
              : `rgba(139, 61, 255, ${trailAlpha * fade})`;
          ctx.fillText(charAt(drop.seed, headRow - i), drop.x, y);
        }
      }
    };

    const loop = (time: number) => {
      if (!visible || !pageVisible || reducedMotion) return;
      if (time - lastTime >= 33) {
        const delta = Math.min((time - lastTime) / 1000, 0.1);
        lastTime = time;
        draw(delta);
      }
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reducedMotion || !visible || !pageVisible) return;
      cancelAnimationFrame(raf);
      lastTime = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else cancelAnimationFrame(raf);
      },
      { rootMargin: "120px" },
    );
    intersectionObserver.observe(canvas);

    const onVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) start();
      else cancelAnimationFrame(raf);
    };
    document.addEventListener("visibilitychange", onVisibility);

    resize();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full select-none ${className}`}
    />
  );
}
