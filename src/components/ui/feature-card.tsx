"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ElementType;
  className?: string;
  hoverLift?: boolean;
  children?: React.ReactNode;
}

export function FeatureCard({
  title,
  description,
  icon: Icon,
  className,
  hoverLift = true,
  children,
}: FeatureCardProps) {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -6 } : undefined}
      className={cn(
        "relative rounded-xl border border-border bg-card p-6 transition-all duration-300 group",
        className,
      )}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
        <Icon />
      </div>
      <h3 className="text-lg font-semibold leading-none tracking-tight mb-3">
        {title}
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-6">
        {description}
      </p>
      {children}
    </motion.div>
  );
}