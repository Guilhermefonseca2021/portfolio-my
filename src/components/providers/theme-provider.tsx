"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: "light" | "dark" | "system";
  enableSystem?: boolean;
};

export function ThemeProvider({ children, defaultTheme = "dark", enableSystem = true, ...props }: ThemeProviderProps) {
  return <NextThemesProvider attribute="class" defaultTheme={defaultTheme} enableSystem={enableSystem} {...props}>{children}</NextThemesProvider>;
}