import {
  Code,
  Server,
  Layers,
  Shield,
  Brain,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { RouteLabel } from "@/components/ui/route-label";
import { SpotlightCard } from "@/components/ui/floating-elements";
import guilhermeCima from "@/_public/guilherme-cima.png";

type Specialty = {
  number: string;
  method: string;
  path: string;
  title: string;
  description: string;
  activities: string[];
  technologies: string[];
  icon: React.ElementType;
};

const SPECIALTIES: Specialty[] = [
  {
    number: "01",
    method: "POST",
    path: "/full-stack",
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
    method: "POST",
    path: "/backend",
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
    method: "PUT",
    path: "/arquitetura",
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
    method: "PATCH",
    path: "/seguranca",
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
    method: "POST",
    path: "/ia",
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
    method: "POST",
    path: "/automacoes",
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
    <section id="especialidades" className="relative px-6 py-20 lg:py-28 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionHeader
              route="/servicos"
              title={<>Serviços como <em className="font-serif italic font-normal text-primary">endpoints.</em></>}
              subtitle="Áreas de atuação que norteiam cada solução que entrego — cada uma responde como uma rota."
            />
          </div>
          {/* Ele visto de cima: PNG transparente na aparência
              original, alinhado à coluna do grid, sem glow atrás
              e sem sombra colorida */}
          <Reveal
            delay={0.15}
            className="pointer-events-none relative mx-auto w-56 shrink-0 select-none sm:w-64 lg:col-span-4 lg:mx-0 lg:mb-14 lg:w-full lg:max-w-[300px] lg:justify-self-end"
          >
            <Image
              src={guilhermeCima}
              alt="Guilherme visto de cima segurando um notebook, camiseta roxa"
              sizes="(max-width: 1024px) 256px, 300px"
              quality={90}
              className="top-person-fade relative w-full"
            />
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SPECIALTIES.map((spec, i) => (
            <Reveal key={spec.number} delay={(i % 3) * 0.08} className="h-full">
              <EndpointCard spec={spec} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function EndpointCard({ spec }: { spec: Specialty }) {
  const Icon = spec.icon;
  return (
    <SpotlightCard className="group flex h-full flex-col rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
      <div className="relative z-10 flex flex-1 flex-col">
      <div className="flex items-center justify-between gap-3">
        <RouteLabel method={spec.method} path={spec.path} />
        <span className="font-mono text-[11px] text-muted-foreground">{spec.number}</span>
      </div>
      <div className="mt-6 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-5 font-display text-xl font-bold tracking-tight">{spec.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{spec.description}</p>

      <ul className="mt-5 space-y-2">
        {spec.activities.map((activity) => (
          <li key={activity} className="flex items-start gap-2 text-sm text-foreground/90">
            <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {activity}
          </li>
        ))}
      </ul>

      <pre className="mt-6 overflow-x-auto rounded-xl border border-border bg-background/70 p-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
{`$ curl -X ${spec.method} fonsecae.dev${spec.path}
→ 201 Created
{ "status": "ok", "entrega": "${spec.title}" }`}
      </pre>

      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        {spec.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            {tech}
          </span>
        ))}
      </div>
      </div>
    </SpotlightCard>
  );
}
