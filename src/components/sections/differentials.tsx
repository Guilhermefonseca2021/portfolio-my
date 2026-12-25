import {
  Layers,
  Code2,
  Zap,
  Shield,
  Monitor,
  Sparkles,
  Database,
  Link,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";

const DIFFERENTIALS = [
  {
    title: "Arquitetura organizada",
    description:
      "Sistemas bem estruturados, de fácil manutenção e preparados para crescer com o negócio.",
    icon: Layers,
  },
  {
    title: "Código sustentável",
    description:
      "Tipagem estática, documentação clara e padrões que reduzem dívida técnica ao longo do tempo.",
    icon: Code2,
  },
  {
    title: "Performance",
    description:
      "Otimização de carregamento, renderização eficiente e entregas rápidas em qualquer conexão.",
    icon: Zap,
  },
  {
    title: "Segurança",
    description:
      "Autenticação robusta, proteção de dados e boas práticas em todas as camadas da aplicação.",
    icon: Shield,
  },
  {
    title: "Responsividade",
    description:
      "Interfaces que se adaptam perfeitamente a desktops, tablets e smartphones.",
    icon: Monitor,
  },
  {
    title: "Experiência do usuário",
    description:
      "Navegação intuitiva, hierarquia visual clara e interações bem planejadas.",
    icon: Sparkles,
  },
  {
    title: "Manutenibilidade",
    description:
      "Código organizado e documentado que facilita atualizações futuras por qualquer desenvolvedor.",
    icon: Database,
  },
  {
    title: "Integrações e automações",
    description:
      "Conectividade com APIs, webhooks e fluxos automatizados que ganham escala com tecnologia.",
    icon: Link,
  },
] as const;

export default function TechnicalDifferentials() {
  return (
    <section id="diferenciais" className="relative px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          route="/diferenciais"
          title={<>Diferenciais <em className="font-serif italic font-normal text-primary">técnicos.</em></>}
          subtitle="Princípios que norteiam cada projeto que entrego."
        />

        <div className="grid gap-x-16 md:grid-cols-2">
          {DIFFERENTIALS.map((diff, i) => (
            <Reveal key={diff.title} delay={(i % 2) * 0.05}>
              <div className="flex gap-5 border-t border-border py-7">
                <diff.icon className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight">
                    {diff.title}
                  </h3>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                    {diff.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
