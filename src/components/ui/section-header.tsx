import * as React from "react";
import { RouteLabel } from "@/components/ui/route-label";
import { Reveal } from "@/components/ui/reveal";

interface SectionHeaderProps {
  title: React.ReactNode;
  subtitle?: string;
  /** Rota da seção no conceito API, ex.: "/servicos" */
  route?: string;
  method?: string;
}

export function SectionHeader({
  title,
  subtitle,
  route,
  method = "GET",
}: SectionHeaderProps) {
  return (
    <Reveal className="mb-14">
      {route && <RouteLabel method={method} path={route} status="200 OK" className="mb-5" />}
      <h2 className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-balance lg:text-6xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
