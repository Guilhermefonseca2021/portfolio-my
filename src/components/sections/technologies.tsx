import {
  Code,
  Database,
  Layers,
  Server,
  Shield,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { FeatureCard } from "@/components/ui/feature-card";

type TechCategory = {
  title: string;
  description: string;
  icon: React.ElementType;
  technologies: string[];
};

const CATEGORIES: TechCategory[] = [
  {
    title: "Frontend",
    description:
      "Interfaces modernas, reativas e acessíveis com foco em experiência do usuário.",
    icon: Code,
    technologies: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    description:
      "APIs e serviços robustos, com integração de dados e lógica de negócio.",
    icon: Server,
    technologies: ["Node.js", "Java", "APIs REST"],
  },
  {
    title: "Banco de Dados",
    description:
      "Modelagem, consultas otimizadas e gerenciamento de dados estruturados.",
    icon: Database,
    technologies: ["PostgreSQL", "Supabase"],
  },
  {
    title: "Infraestrutura",
    description:
      "Containers, versionamento, CI/CD e hospedagem em nuvem.",
    icon: Layers,
    technologies: ["Docker", "Git", "GitHub", "Vercel"],
  },
  {
    title: "Outras Áreas",
    description:
      "Segurança da informação, inteligência artificial e automações.",
    icon: Shield,
    technologies: [
      "Segurança da informação",
      "Inteligência artificial",
      "Automações",
    ],
  },
] as const;

export default function Technologies() {
  return (
    <section id="tecnologias" className="relative px-6 py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          route="/tecnologias"
          title={<>Tecnologias<em className="font-serif italic font-normal text-primary">.</em></>}
          subtitle="Ferramentas que utilizo para entregar qualidade e escala."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 order-last lg:order-none">
            <div className="sticky top-24 lg:top-24">
              <div className="space-y-6">
                <div className="rounded-3xl border border-border bg-card p-6">
                  <h3 className="text-lg font-semibold mb-4">Stack completa</h3>
                  <ul className="space-y-3">
                    {[
                      "Frontend · React, Next.js, TypeScript, Tailwind",
                      "Backend · Node.js, Java, APIs REST",
                      "Banco · PostgreSQL, Supabase",
                      "Infra · Docker, Git, GitHub, Vercel",
                      "Outras · Segurança, IA, Automações",
                    ].map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-muted leading-relaxed"
                      >
                        <span className="flex h-2 w-2 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold">
                          •
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl border border-border bg-card p-6">
                  <h3 className="text-lg font-semibold mb-4">Abordagem</h3>
                  <p className="text-sm text-muted leading-relaxed">
                    Sem níveis de domínio inventados. Cada tecnologia listada
                    é parte ativa do meu trabalho diário.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid gap-6 lg:grid-cols-3">
            {CATEGORIES.map((category) => (
              <FeatureCard
                key={category.title}
                title={category.title}
                description={category.description}
                icon={category.icon}
                className="group relative overflow-hidden"
              >
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border/50 bg-background px-2.5 py-0.5 text-[10px] font-medium text-muted transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </FeatureCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
