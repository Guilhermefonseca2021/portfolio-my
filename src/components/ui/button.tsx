"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "ghost" | "link";
  size?: "sm" | "md" | "lg";
  href?: string;
}

export function Button({
  className,
  variant = "default",
  size = "md",
  href,
  ...buttonProps
}: ButtonProps) {
  const variants = {
    default:
      "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-glow-primary active:scale-95",
    destructive:
      "bg-destructive text-destructive-foreground hover:bg-destructive/90 active:scale-95",
    outline:
      "border border-input bg-background hover:bg-secondary/10 hover:text-accent-foreground active:scale-95",
    ghost: "hover:bg-accent/10 hover:text-accent-foreground active:scale-95",
    link: "text-primary underline-offset-4 hover:underline",
  };

  const sizes = {
    sm: "h-9 px-3 text-xs font-medium",
    md: "h-10 px-6 py-2.5 text-base font-medium",
    lg: "h-11 px-8 py-3 text-lg font-semibold",
  };

  const className_ = cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );

  const extra = href ? { href } : { type: "button" };

  if (href) {
    return (
      <a
        {...(extra as React.ComponentPropsWithoutRef<"a">)}
        className={className_}
        {...(buttonProps as React.ComponentPropsWithoutRef<"a">)}
      />
    );
  }

  return (
    <button
      {...(extra as React.ComponentPropsWithoutRef<"button">)}
      className={className_}
      {...(buttonProps as React.ComponentPropsWithoutRef<"button">)}
    />
  );
}
