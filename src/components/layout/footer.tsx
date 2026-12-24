import { Github, Linkedin, Instagram } from "lucide-react";

const SOCIALS = [
  {
    name: "GitHub",
    href: "https://github.com/Guilhermefonseca2021",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/guilherme-fonseca-9a75241b9/",
    icon: Linkedin,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/fonsecae.dev/",
    icon: Instagram,
  },
] as const;

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 pt-16 lg:px-8">
        <p aria-hidden="true" className="mb-12 select-none whitespace-nowrap font-display text-[11vw] font-bold uppercase leading-none tracking-tight text-foreground/[0.07] lg:text-[9rem]">
          Fonsecae.dev
        </p>
      </div>
      <div className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
        <div className="lg:flex lg:items-center lg:justify-between gap-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-2 font-mono font-bold text-lg tracking-tight">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                fonsecae<span className="text-primary">.dev</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              Engenheiro de Software e Designer especializado em soluções
              digitais modernas, arquitetura de sistemas e experiências de
              usuário de alto padrão.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12 mt-8 lg:mt-0">
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4">
                Navegação
              </h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="#projetos"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Projetos
                  </a>
                </li>
                <li>
                  <a
                    href="#especialidades"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Especialidades
                  </a>
                </li>
                <li>
                  <a
                    href="#tecnologias"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Tecnologias
                  </a>
                </li>
                <li>
                  <a
                    href="#contato"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Contato
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4">
                Contato
              </h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href="mailto:contato@fonsecae.dev"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    contato@fonsecae.dev
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/Guilhermefonseca2021"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/guilherme-fonseca-9a75241b9/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 lg:mt-0">
            <div className="flex items-center gap-4 mb-6">
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Guilherme Fonseca. {new Date().getFullYear()} Todos os direitos
              reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
