import Link from "next/link";
import { Github, Linkedin, Instagram, ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { BrandMark } from "@/components/ui/brand-mark";
import { WHATSAPP_NUMBER_DISPLAY, WHATSAPP_URL } from "@/lib/contact";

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
      {/* WhatsApp bem claro pro cliente: faixa de destaque antes das colunas */}
      <div className="mx-auto max-w-7xl px-6 pb-12 lg:px-8">
        <div className="flex flex-col gap-5 rounded-3xl border border-[#25d366]/30 bg-[#25d366]/[0.07] p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white shadow-md">
              <WhatsAppIcon className="h-6 w-6" />
            </span>
            <div>
              <p className="font-display text-xl font-bold tracking-tight text-foreground">
                Prefere falar direto no WhatsApp?
              </p>
              <p className="text-sm text-muted-foreground">
                Chama no {WHATSAPP_NUMBER_DISPLAY} e me conta sua ideia de
                site ou projeto.
              </p>
            </div>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#25d366] px-7 text-base font-semibold text-[#06281a] shadow-md transition-all duration-200 hover:brightness-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366] focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Conversar no WhatsApp
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
        <div className="lg:flex lg:items-center lg:justify-between gap-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-8 w-8" />
              <span className="font-mono text-lg font-bold tracking-tight">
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
                  <Link
                    href="/#projetos"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Projetos
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#especialidades"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Especialidades
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#tecnologias"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Tecnologias
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#contato"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Contato
                  </Link>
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
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-[#25d366] transition-colors"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25d366]" />
                    WhatsApp {WHATSAPP_NUMBER_DISPLAY}
                  </a>
                </li>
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
