"use client";

import { useEffect } from "react";

export function ThemeBackgroundSync() {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    const updateBgClass = () => {
      const isDark = html.classList.contains("dark");
      // Remove both SVG background classes to prevent color tinting
      body.classList.remove("dark-bg-svg", "light-bg-svg");
      // Add a simple background color class instead
      body.classList.add(isDark ? "dark-bg" : "light-bg");
    };

    updateBgClass();

    const observer = new MutationObserver(updateBgClass);
    observer.observe(html, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  return null;
}