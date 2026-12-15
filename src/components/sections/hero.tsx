"use client";

import { ArrowRight, Mail, Code, Server, Layers, Shield, Brain, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const SPECIALTIES = [
  { title: "Full Stack", icon: Code },
  { title: "Backend", icon: Server },
  { title: "Arquitetura", icon: Layers },
  { title: "Segurança", icon: Shield },
  { title: "IA", icon: Brain },
  { title: "Automações", icon: Zap },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center px-6 pt-20 pb-24 overflow-hidden"
      aria-label="Hero"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left column: Content (8/12 on desktop) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Top label */}
            <div
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-1.5 text-[11px] font-medium tracking-wider text-muted transition-colors"
            >
              <span className="relative flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span>
              Disponível para novos projetos
            </div>

            {/* Main title */}
            <h1 className="text-[56px] lg:text-[80px] font-black leading-[1.02] tracking-tight text-balance text-foreground">
              Transformando<span className="text-primary"> ideias</span> em
              soluções<span className="text-primary"> digitais.</span>
            </h1>

            {/* Description */}
            <p className="text-lg lg:text-xl leading-relaxed text-muted max-w-xl text-balance">
              Desenvolvo sistemas, aplicações web e experiências digitais com
              foco em arquitetura, performance, segurança e qualidade de
              engenharia.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                className="flex items-center gap-2"
                href="#projetos"
              >
                Ver projetos
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="flex items-center gap-2"
                href="mailto:contato@fonsecae.dev"
              >
                <Mail className="h-5 w-5" /> Entre em contato
              </Button>
            </div>

            {/* Specialties chips */}
            <div className="flex flex-wrap gap-3">
              {SPECIALTIES.map((spec) => (
                <div
                  key={spec.title}
                  className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-xs font-medium text-muted hover:border-primary/50 transition-colors"
                >
                  <spec.icon className="h-3 w-3" />
                  {spec.title}
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Graphic elements (4/12 on desktop) */}
          <div className="lg:col-span-4 hidden lg:block relative">
            <div className="relative h-64">
              <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-[40px]" />
              <div className="absolute inset-0 bg-accent/5 rounded-2xl blur-[60px]" />
              <div className="relative h-full w-full grid gap-1 opacity-20">
                {[...Array(16)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-primary rounded-sm"
                    style={{
                      width: i % 2 === 0 ? "1px" : "2px",
                      height: i % 3 === 0 ? "2px" : "1px",
                    }}
                  />
                ))}
              </div>
              <div className="absolute top-1/4 right-0 h-[1px] w-full bg-border/50" />
              <div className="absolute bottom-1/4 left-0 h-[1px] w-full bg-border/50" />
            </div>
          </div>
        </div>
      </div>

      {/* Background depth elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />
      </div>
    </section>
  );
}
