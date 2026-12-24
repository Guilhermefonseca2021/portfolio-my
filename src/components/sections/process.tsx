import { motion } from "framer-motion";
import { Search, Layers, Code, CheckCircle, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";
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
    <section id="processo" className="relative px-6 py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          route="/processo"
          title={<>Processo de <em className="font-serif italic font-normal text-primary">desenvolvimento.</em></>}
          subtitle="Cada projeto segue um método estruturado para garantir qualidade, previsibilidade e entregas consistentes — do request ao deploy."
        />

        <div className="relative">
          {/* Connector line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden lg:block" />

          <div className="grid gap-8 lg:grid-cols-12">
            {STEPS.map((step, i) => (
              <ProcessStep
                key={step.number}
                step={step}
                index={i}
                total={STEPS.length}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessStep({
  step,
  index,
  total,
}: {
  step: (typeof STEPS)[number];
  index: number;
  total: number;
}) {
  const Icon = step.icon;
  const isLast = index === total - 1;
  const isEven = index % 2 === 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={cn(
        "relative lg:col-span-6 px-4",
        isEven ? "lg:col-start-1" : "lg:col-start-7"
      )}
    >
      <div className={cn("relative", !isLast && "pb-16")}>
        {/* Connector dots */}
        <div className="absolute left-1/2 -top-1 w-3 h-3 rounded-full bg-primary border-4 border-card lg:left-auto lg:right-full lg:-top-0.5" />
        {!isLast && (
          <div className="absolute left-1/2 top-1/4 bottom-[calc(50%+6px)] w-[1px] bg-border lg:left-auto lg:right-full lg:top-0 lg:bottom-auto lg:h-[calc(50%-6px)]" />
        )}

        <div className={cn("relative z-10", isEven ? "pr-8 lg:pr-0 lg:pl-8" : "pl-8 lg:pl-0 lg:pr-8")}>
          {/* Number badge */}
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-primary bg-primary text-primary-foreground text-sm font-bold mb-4">
            {step.number}
          </div>

          <h3 className="text-lg font-semibold leading-none tracking-tight mb-2">
            {step.title}
          </h3>
          <p className="text-sm text-muted leading-relaxed max-w-md">
            {step.description}
          </p>
          <Icon className="h-5 w-5 text-primary mt-4" />
        </div>
      </div>
    </motion.div>
  );
}


