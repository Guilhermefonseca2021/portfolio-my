import { Search, Layers, Code, CheckCircle, Rocket } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

const STEPS = [
  {
    number: "01",
    title: "Descoberta e planejamento",
    description:
      "Entendimento do negócio, definição de escopo, requisitos e roadmap alinhado aos objetivos do cliente.",
    icon: Search,
  },
  {
    number: "02",
    title: "Arquitetura e estruturação",
    description:
      "Modelagem de sistemas, escolha de tecnologias, definição de banco de dados e estrutura de código escalável.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Desenvolvimento",
    description:
      "Implementação de front-end e back-end com código limpo, tipagem estática e boas práticas de engenharia.",
    icon: Code,
  },
  {
    number: "04",
    title: "Testes e otimização",
    description:
      "Validação de funcionalidades, testes de performance, segurança e responsividade em diferentes dispositivos.",
    icon: CheckCircle,
  },
  {
    number: "05",
    title: "Entrega e evolução",
    description:
      "Deploy em produção, monitoramento, suporte contínuo e evolução baseada em métricas reais de uso.",
    icon: Rocket,
  },
] as const;

export default function Process() {
  return (
    <section id="processo" className="relative px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          route="/processo"
          title={<>Processo de <em className="font-serif italic font-normal text-primary">desenvolvimento.</em></>}
          subtitle="Cada projeto segue um método estruturado para garantir qualidade, previsibilidade e entregas consistentes — do request ao deploy."
        />

        <ol className="max-w-3xl">
          {STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.05}>
              <li className="relative grid grid-cols-[3rem_1fr] gap-5 pb-12 last:pb-0 sm:grid-cols-[4rem_1fr] sm:gap-8">
                {i < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-6 top-14 w-px bg-border sm:left-8"
                  />
                )}
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background font-mono text-sm font-bold text-primary sm:h-16 sm:w-16 sm:text-base">
                  {step.number}
                </span>
                <div className="pt-1 sm:pt-3">
                  <h3 className="flex items-center gap-3 font-display text-xl font-bold tracking-tight">
                    {step.title}
                    <step.icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  </h3>
                  <p className="mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
