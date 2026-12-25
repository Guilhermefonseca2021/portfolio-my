"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { RouteLabel } from "@/components/ui/route-label";
import pose from "@/_public/guilherme-pose.webp";

const MARQUEE = [
  "React", "Next.js", "TypeScript", "Node.js", "Java", "PostgreSQL",
  "Supabase", "Tailwind CSS", "Docker", "APIs REST", "Automações", "IA",
];

const STATS = [
  { value: "+04", label: "anos de experiência", icon: Layers },
  { value: "05", label: "frentes de tecnologia", icon: Cpu },
  { value: "Backend", label: "perfil de atuação", icon: Code2 },
  { value: "200 OK", label: "status — disponível", icon: CheckCircle2 },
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
      <div aria-hidden="true" className="bg-blueprint absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-6 pb-14 pt-14 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Coluna de texto — elementização dele, composição da referência */}
          <div className="relative z-20 lg:col-span-7">
            <motion.div {...fade(0)} className="flex flex-wrap items-center gap-3">
              <RouteLabel method="GET" path="/guilherme-fonseca" status="200 OK" />
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-1.5 font-mono text-[11px] tracking-wider text-muted-foreground">
                <span className="relative flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Disponível para novos projetos
              </span>
            </motion.div>

            <h1 className="mt-8 font-display font-bold uppercase leading-[0.92] tracking-tight">
              <motion.span
                {...fade(0.08)}
                className="gradient-name block text-[13vw] sm:text-7xl lg:text-[6.4rem] xl:text-[7.2rem]"
              >
                Guilherme
              </motion.span>
              <motion.span
                {...fade(0.18)}
                className="text-outline block text-[13vw] sm:text-7xl lg:text-[6.4rem] xl:text-[7.2rem]"
              >
                Fonseca
              </motion.span>
            </h1>

            <motion.p
              {...fade(0.26)}
              className="mt-8 max-w-xl font-display text-3xl font-medium leading-tight tracking-tight lg:text-4xl"
            >
              Tecnologia, <em className="font-serif italic font-normal text-primary">design</em>{" "}
              &amp; código — transformando <em className="font-serif italic font-normal">ideias</em>{" "}
              em soluções <em className="font-serif italic font-normal text-primary">digitais.</em>
            </motion.p>

            <motion.p
              {...fade(0.34)}
              className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              Desenvolvo sistemas, aplicações web e experiências digitais com
              foco em arquitetura, performance, segurança e qualidade de
              engenharia.
            </motion.p>

            <motion.div {...fade(0.42)} className="mt-8 flex flex-wrap items-center gap-4">
              <Button size="lg" className="rounded-full" href="#projetos">
                Ver projetos <ArrowRight className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="rounded-full" href="mailto:contato@fonsecae.dev">
                <Mail className="h-5 w-5" /> Entre em contato
              </Button>
            </motion.div>
          </div>

          {/* Ele grande à direita, arco fino na cor de identidade atrás */}
          <motion.div
            {...fade(0.2)}
            className="relative z-10 mx-auto w-full max-w-[540px] lg:col-span-5 lg:max-w-none"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
              {/* Arco fino azul → roxo contornando ele, sem glow */}
              <svg
                viewBox="0 0 600 600"
                className="absolute left-1/2 top-1/2 h-[112%] w-[112%] -translate-x-1/2 -translate-y-[54%] opacity-60 dark:opacity-80"
                fill="none"
              >
                <defs>
                  <linearGradient id="hero-arc" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#4f7cff" />
                    <stop offset="52%" stopColor="#8b3dff" />
                    <stop offset="100%" stopColor="#8b3dff" />
                  </linearGradient>
                </defs>
                <path
                  d="M 84 486 A 252 252 0 1 1 516 486"
                  stroke="url(#hero-arc)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <Image
              src={pose}
              alt="Guilherme Fonseca"
              priority
              sizes="(max-width: 1024px) 88vw, 540px"
              className="hero-pose-fade relative z-10 mx-auto h-auto w-[min(88vw,500px)] select-none object-contain lg:w-full"
            />

            {/* Card flutuante de vidro sobre a foto */}
            <motion.div
              {...fade(0.5)}
              className="absolute bottom-[16%] left-0 z-20 flex items-center gap-4 rounded-2xl border border-border bg-card/80 px-5 py-4 shadow-lg backdrop-blur-md sm:left-[2%]"
            >
              <Code2 className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
              <p className="font-display text-base font-semibold leading-snug tracking-tight">
                Backend
                <br />
                Develop
                <br />
                Engineer
              </p>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-white">
                <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          {...fade(0.36)}
          className="relative z-20 mt-14 grid grid-cols-2 border-y border-border lg:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="border-border px-5 py-6 [&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0">
              <stat.icon className="h-5 w-5 text-primary" aria-hidden="true" />
              <p className="mt-2 font-display text-3xl font-bold tracking-tight lg:text-4xl">{stat.value}</p>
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
