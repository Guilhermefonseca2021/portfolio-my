"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowDownRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RouteLabel } from "@/components/ui/route-label";

const MARQUEE = [
  "React", "Next.js", "TypeScript", "Node.js", "Java", "PostgreSQL",
  "Supabase", "Tailwind CSS", "Docker", "APIs REST", "Automações", "IA",
];

const STATS = [
  { value: "06", label: "áreas de especialidade" },
  { value: "05", label: "frentes de tecnologia" },
  { value: "Full Stack", label: "perfil de atuação" },
  { value: "200 OK", label: "status — disponível" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section id="hero" className="relative overflow-hidden" aria-label="Hero">
      <div aria-hidden="true" className="bg-blueprint absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[560px] w-[560px] translate-x-1/3 rounded-full bg-primary/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-16 lg:px-8 lg:pt-24">
        <motion.div {...fade(0)} className="flex flex-wrap items-center justify-between gap-4">
          <RouteLabel method="GET" path="/guilherme-fonseca" status="200 OK" />
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-1.5 font-mono text-[11px] tracking-wider text-muted-foreground">
            <span className="relative flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Disponível para novos projetos
          </span>
        </motion.div>

        <motion.h1
          {...fade(0.08)}
          className="mt-10 font-display font-bold uppercase leading-[0.92] tracking-tight"
        >
          <span className="gradient-name block text-[13.5vw] lg:text-[10.5rem]">Guilherme</span>
          <span className="text-outline block text-[13.5vw] lg:text-[10.5rem]">Fonseca</span>
        </motion.h1>

        <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
          <motion.div {...fade(0.16)} className="space-y-6 lg:col-span-8">
            <p className="font-display text-3xl font-medium leading-tight tracking-tight lg:text-4xl">
              Tecnologia, <em className="font-serif italic font-normal text-primary">design</em>{" "}
              &amp; código — transformando <em className="font-serif italic font-normal">ideias</em>{" "}
              em soluções <em className="font-serif italic font-normal text-primary">digitais.</em>
            </p>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              Desenvolvo sistemas, aplicações web e experiências digitais com
              foco em arquitetura, performance, segurança e qualidade de
              engenharia.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="lg" className="rounded-full" href="#projetos">
                Ver projetos <ArrowRight className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="rounded-full" href="mailto:contato@fonsecae.dev">
                <Mail className="h-5 w-5" /> Entre em contato
              </Button>
            </div>
          </motion.div>

          <motion.div {...fade(0.24)} className="hidden justify-end lg:col-span-4 lg:flex">
            <a
              href="#contato"
              aria-label="Vamos conversar — ir para contato"
              className="group relative grid h-36 w-36 place-items-center rounded-full border border-border bg-card/60 backdrop-blur transition-colors hover:border-primary/50"
            >
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
                <defs>
                  <path id="hero-circle" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
                </defs>
                <text className="fill-muted-foreground font-mono text-[8.5px] uppercase tracking-[2.5px]">
                  <textPath href="#hero-circle">vamos conversar • vamos conversar •</textPath>
                </text>
              </svg>
              <ArrowDownRight className="h-8 w-8 text-primary transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        <motion.div
          {...fade(0.3)}
          className="mt-16 grid grid-cols-2 border-y border-border lg:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="border-border px-5 py-6 [&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0">
              <p className="font-display text-3xl font-bold tracking-tight lg:text-4xl">{stat.value}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="relative overflow-hidden border-b border-border py-5" aria-hidden="true">
        <div className="marquee-track gap-0">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {MARQUEE.map((tech) => (
                <span
                  key={`${copy}-${tech}`}
                  className="flex items-center gap-8 pr-8 font-display text-2xl font-semibold uppercase tracking-tight text-muted-foreground/70"
                >
                  {tech}
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
