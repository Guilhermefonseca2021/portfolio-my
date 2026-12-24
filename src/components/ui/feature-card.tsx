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
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      whileHover={hoverLift ? { y: -6 } : undefined}
      className={cn(
        "group relative h-full rounded-3xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/40",
        className,
      )}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
        <Icon />
      </div>
      <h3 className="font-display text-lg font-bold leading-tight tracking-tight mb-3">
        {title}
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-6">
        {description}
      </p>
      {children}
    </motion.div>
  );
}