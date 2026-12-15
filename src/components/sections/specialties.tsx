import {
  Code,
  Server,
  Layers,
  Shield,
  Brain,
  Zap,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { FeatureCard } from "@/components/ui/feature-card";

type Specialty = {
  number: string;
  title: string;
  description: string;
  activities: string[];
  technologies: string[];
  icon: React.ElementType;
};

const SPECIALTIES: Specialty[] = [
  {
    number: "01",
    title: "Desenvolvimento Full Stack",
    description:
      "Aplicações web completas, do front-end ao back-end, com foco em experiência do usuário e performance.",
    activities: [
      "Interfaces reativas com React e Next.js",
      "APIs robustas com Node.js e Java",
      "Integração de serviços de terceiros",
      "Deploy e hospedagem em nuvem",
    ],
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind"],
    icon: Code,
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "APIs robustas, seguras e escaláveis, com integração de bancos de dados e serviços de terceiros.",
    activities: [
      "Arquitetura de APIs REST",
      "Autenticação e autorização",
      "Integração com bancos de dados",
      "Microserviços e filas",
    ],
    technologies: ["Node.js", "Java", "Express", "PostgreSQL", "Supabase"],
    icon: Server,
  },
  {
    number: "03",
    title: "Arquitetura de Software",
    description:
      "Projeto de sistemas bem estruturados, de fácil manutenção e preparados para crescer com o negócio.",
    activities: [
      "Modelagem de domínio",
      "Padrões de projeto",
      "Escalabilidade e performance",
      "Documentação técnica",
    ],
    technologies: ["UML", "Clean Architecture", "SOLID", "DDD", "MVC"],
    icon: Layers,
  },
  {
    number: "04",
    title: "Segurança da Informação",
    description:
      "Proteção de dados, autenticação segura e boas práticas em todas as camadas da aplicação.",
    activities: [
      "Criptografia de dados sensíveis",
      "RLS e políticas de acesso",
      "Auditoria e logs",
      "Proteção contra vulnerabilidades",
    ],
    technologies: ["JWT", "OAuth 2.0", "RLS", "Criptografia", "OWASP"],
    icon: Shield,
  },
  {
    number: "05",
    title: "Inteligência Artificial",
    description:
      "Integração de modelos de IA e automações inteligentes em produtos digitais.",
    activities: [
      "Integração com LLMs",
      "RAG e bases de conhecimento",
      "Análise de dados preditiva",
      "Agentes autônomos",
    ],
    technologies: ["Python", "LangChain", "OpenAI", "TensorFlow", "Pandas"],
    icon: Brain,
  },
  {
    number: "06",
    title: "Automação e Integrações",
    description:
      "Fluxos automatizados que reduzem trabalho manual e ganham escala com tecnologia.",
    activities: [
      "n8n e Zapier",
      "Integração com WhatsApp Business",
      "Webhooks e schedulers",
      "Sincronização de dados",
    ],
    technologies: ["n8n", "Zapier", "WhatsApp API", "Webhooks", "Node.js"],
    icon: Zap,
  },
];

export default function Specialties() {
  return (
    <section id="especialidades" className="relative px-6 py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Especialidades."
          subtitle="Áreas de atuação que norteiam cada solução que entrego."
        />

        {/* Grid uniforme com cards consistentes */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Featured: Full Stack (spans 6 cols) */}
          <div className="lg:col-span-6 lg:col-start-1">
            <FeaturedSpecialtyCard spec={SPECIALTIES[0]} />
          </div>

          {/* Outros 5 cards, 2 colunas cada */}
          <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {SPECIALTIES.slice(1).map((spec) => (
              <SpecialtyCard key={spec.number} spec={spec} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedSpecialtyCard({ spec }: { spec: Specialty }) {
  const Icon = spec.icon;
  return (
    <div className="relative rounded-2xl border border-border bg-card p-8 lg:p-12 shadow-xl border-primary/20 overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Icon className="h-24 w-24 text-primary" />
      </div>
      <div className="relative z-10 flex items-start gap-4 mb-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <span className="text-[11px] font-mono font-medium text-muted tracking-wider uppercase block mb-1">
            {spec.number}
          </span>
          <h3 className="text-2xl font-bold leading-none tracking-tight">
            {spec.title}
          </h3>
        </div>
      </div>
      <p className="text-sm text-muted leading-relaxed mb-8 max-w-md">
        {spec.description}
      </p>
      <div className="space-y-3 mb-8">
        {spec.activities.map((activity, i) => (
          <div key={i} className="flex items-start gap-2">
            <span className="flex h-2 w-2 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold">
              •
            </span>
            <span className="text-sm text-foreground leading-relaxed">
              {activity}
            </span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 pt-6 border-t border-border/50">
        {spec.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-border/50 bg-background px-2.5 py-0.5 text-[10px] font-medium text-muted transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

function SpecialtyCard({ spec }: { spec: Specialty }) {
  const Icon = spec.icon;
  return (
    <FeatureCard
      title={spec.title}
      description={spec.description}
      icon={Icon}
      className="border-primary/10"
    >
      {spec.technologies.map((tech) => (
        <span
          key={tech}
          className="mt-4 inline-block rounded-full border border-border/50 bg-background px-2.5 py-0.5 text-[10px] font-medium text-muted transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary"
        >
          {tech}
        </span>
      ))}
    </FeatureCard>
  );
}


