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
import { FeatureCard } from "@/components/ui/feature-card";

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
    <section id="diferenciais" className="relative px-6 py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          route="/diferenciais"
          title={<>Diferenciais <em className="font-serif italic font-normal text-primary">técnicos.</em></>}
          subtitle="Princípios que norteiam cada projeto que entrego."
        />

        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
          {DIFFERENTIALS.map((diff) => (
            <FeatureCard
              key={diff.title}
              title={diff.title}
              description={diff.description}
              icon={diff.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
