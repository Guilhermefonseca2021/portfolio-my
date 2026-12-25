import {
  Code,
  Database,
  Layers,
  Server,
  Shield,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";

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
    <section id="tecnologias" className="relative px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          route="/tecnologias"
          title={<>Tecnologias<em className="font-serif italic font-normal text-primary">.</em></>}
          subtitle="Ferramentas que utilizo para entregar qualidade e escala. Sem níveis de domínio inventados — cada tecnologia listada é parte ativa do meu trabalho diário."
        />

        <div className="border-t border-border">
          {CATEGORIES.map((category, i) => (
            <Reveal key={category.title} delay={i * 0.05}>
              <div className="grid gap-4 border-b border-border py-8 md:grid-cols-12 md:items-baseline md:gap-8">
                <div className="flex items-center gap-3 md:col-span-3">
                  <category.icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold tracking-tight">
                    {category.title}
                  </h3>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:col-span-4">
                  {category.description}
                </p>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 md:col-span-5 md:justify-end">
                  {category.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="font-mono text-xs tracking-wide text-foreground/85"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
