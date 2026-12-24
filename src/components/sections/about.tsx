import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { Mail, Globe, Code, Zap, Shield, Brain } from "lucide-react";
import avatar from "@/_public/logo.jpeg";
import { RouteLabel } from "@/components/ui/route-label";
import { Reveal } from "@/components/ui/reveal";

const INFO = [
  {
    label: "Perfil",
    value: "Engenheiro de Software & Designer",
  },
  {
    label: "Especialidade",
    value: "Full Stack & Arquitetura",
  },
  {
    label: "Disponibilidade",
    value: "Aberto a novos projetos",
  },
];

const HIGHLIGHTS = [
  { title: "Engenharia de Software", icon: Code },
  { title: "Arquitetura de Sistemas", icon: Globe },
  { title: "Segurança da Informação", icon: Shield },
  { title: "Inteligência Artificial", icon: Brain },
  { title: "Automações & Integrações", icon: Zap },
];

export default function About() {
  return (
    <section id="sobre" className="relative px-6 py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16">
          {/* Left column: Presentation (7/12) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex -space-x-3">
              <motion.div
                className="relative z-10 rounded-2xl overflow-hidden shadow-xl border border-border bg-card"
              >
                <ImageWrapper src={avatar.src} alt="Guilherme Fonseca" />
              </motion.div>
            </div>

            <Reveal className="space-y-6">
              <RouteLabel method="GET" path="/sobre" status="200 OK" />
              <h2 className="font-display text-5xl font-bold leading-[1.02] tracking-tight lg:text-6xl">
                Sobre <em className="font-serif italic font-normal text-primary">mim.</em>
              </h2>
              <p className="text-lg lg:text-xl leading-relaxed text-muted max-w-xl">
                Sou desenvolvedor e designer especializado na criação de
                soluções digitais modernas, combinando engenharia de software,
                arquitetura de sistemas e experiência do usuário.
              </p>
              <p className="text-lg lg:text-xl leading-relaxed text-muted max-w-xl">
                Atuo no desenvolvimento de aplicações web, sistemas,
                integrações e automações, priorizando código organizado,
                segurança, escalabilidade e interfaces intuitivas.
              </p>
              <p className="text-lg lg:text-xl leading-relaxed text-muted max-w-xl">
                Meu objetivo é transformar necessidades reais em produtos
                digitais eficientes, bem estruturados e preparados para
                evoluir.
              </p>
            </Reveal>
          </div>

          {/* Right column: Complementary info (5/12) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="rounded-3xl border border-border bg-card p-8">
              <h3 className="mb-6 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">{"// informações"}</h3>
              <div className="space-y-4">
                {INFO.map((item) => (
                  <div key={item.label} className="flex justify-between items-start border-b border-border/50 pb-3 last:border-0 last:pb-0">
                    <span className="text-xs font-medium text-muted uppercase tracking-wider">
                      {item.label}
                    </span>
                    <span className="text-sm text-foreground font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-8">
              <h3 className="mb-6 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">{"// áreas de foco"}</h3>
              <div className="grid gap-3">
                {HIGHLIGHTS.map((h) => (
                  <div
                    key={h.title}
                    className="flex items-center gap-3 rounded-lg border border-border bg-background px-3 py-2 hover:bg-primary/5 hover:border-primary/30 transition-colors"
                  >
                    <h.icon className="h-4 w-4 text-primary" />
                    <span className="text-sm text-foreground">{h.title}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-8">
              <h3 className="mb-6 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">{"// contato direto"}</h3>
              <div className="space-y-4">
                <Link
                  href="mailto:contato@fonsecae.dev"
                  className="flex items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 hover:bg-primary/5 hover:border-primary/30 transition-colors"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs font-medium text-muted">E-mail</p>
                    <p className="text-sm text-foreground">contato@fonsecae.dev</p>
                  </div>
                </Link>
                <Link
                  href="#contato"
                  className="flex items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 hover:bg-primary/5 hover:border-primary/30 transition-colors"
                >
                  <Globe className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs font-medium text-muted">Conversar</p>
                    <p className="text-sm text-foreground">Vamos iniciar um projeto</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImageWrapper({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={500}
      height={500}
      className="w-full h-full object-cover object-center"
      decoding="async"
      priority
    />
  );
}
