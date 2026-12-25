import Image from "next/image";
import Link from "next/link";
import { Mail, Globe, Code, Zap, Shield, Brain } from "lucide-react";
import { RouteLabel } from "@/components/ui/route-label";
import { Reveal } from "@/components/ui/reveal";
import BinaryRain from "@/components/layout/binary-rain";
import cenaMonitores from "@/_public/cena-monitores.webp";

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
    <section id="sobre" className="relative px-6 py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16">
          {/* Left column: Presentation (7/12) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Cena completa dele de costas nos monitores, solta e
                mesclando no fundo — sem card em volta da imagem */}
            <Reveal className="relative z-10 space-y-6">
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
              {/* Cena integrada à coluna do grid: sem glow atrás,
                  sem margem negativa, legenda alinhada ao texto */}
              <figure className="relative mt-4">
                {/* Binários animados só neste elemento, atrás da cena */}
                <div
                  aria-hidden="true"
                  className="binary-merge pointer-events-none absolute inset-0 opacity-60 dark:opacity-80"
                >
                  <BinaryRain density={0.7} />
                </div>
                <Image
                  src={cenaMonitores}
                  alt="Guilherme trabalhando em três monitores em ambiente dark roxo"
                  sizes="(max-width: 1024px) 100vw, 720px"
                  quality={90}
                  className="scene-merge relative aspect-[16/10] w-full object-cover object-[50%_46%]"
                />
                <figcaption className="relative mt-3 font-mono text-[11px] tracking-wider text-muted-foreground">
                  {"// workspace — onde o código acontece"}
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* Right column: Complementary info (5/12) */}
          <div className="mt-16 space-y-10 lg:col-span-5 lg:mt-0">
            <div className="border-t border-border pt-8">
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

            <div className="border-t border-border pt-8">
              <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">{"// áreas de foco"}</h3>
              <div className="divide-y divide-border/60">
                {HIGHLIGHTS.map((h) => (
                  <div
                    key={h.title}
                    className="flex items-center gap-3 py-3"
                  >
                    <h.icon className="h-4 w-4 text-primary" />
                    <span className="text-sm text-foreground">{h.title}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <h3 className="mb-6 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">{"// contato direto"}</h3>
              <div className="space-y-4">
                <Link
                  href="mailto:contato@fonsecae.dev"
                  className="group flex items-center gap-3 border-b border-border/60 py-4 transition-colors last:border-0 hover:text-primary"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  <div>
                    <p className="text-xs font-medium text-muted">E-mail</p>
                    <p className="text-sm text-foreground">contato@fonsecae.dev</p>
                  </div>
                </Link>
                <Link
                  href="#contato"
                  className="group flex items-center gap-3 border-b border-border/60 py-4 transition-colors last:border-0 hover:text-primary"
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
