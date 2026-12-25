import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { RouteLabel } from "@/components/ui/route-label";
import { Reveal } from "@/components/ui/reveal";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { WHATSAPP_URL } from "@/lib/contact";
import BinaryRain from "@/components/layout/binary-rain";
import cenaRei from "@/_public/cena-rei.webp";

/**
 * Faixa de CTA após os projetos: tipografia forte pra fechar cliente.
 * O rei ocupa a coluna direita do grid (composição intencional, sem
 * position absolute arbitrário), inteiro, mesclando no fundo — sem
 * glow atrás, sem sombra colorida. Binários contidos só atrás dele.
 */
export default function Cta() {
  return (
    <section
      id="fechar-projeto"
      className="relative overflow-hidden px-6 py-20 lg:py-28"
      aria-label="Fechar um projeto"
    >
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12">
        <Reveal className="max-w-3xl space-y-7 lg:col-span-7">
          <RouteLabel method="POST" path="/fechar-projeto" />
          <h2 className="font-display text-[13vw] font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Seu site{" "}
            <span className="gradient-name">profissional</span> começa aqui.
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-muted lg:text-xl">
            Site, sistema ou automação: me conta a ideia e eu retorno com o
            caminho — presença, credibilidade e um canal de vendas de verdade
            pra sua empresa, sem compromisso.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#25d366] px-7 text-base font-semibold text-[#06281a] shadow-md transition-all duration-200 hover:brightness-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366] focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chamar no WhatsApp
            </a>
            <a
              href="#contato"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-input px-7 text-base font-medium transition-all duration-200 hover:border-primary/40 hover:bg-primary/5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Preencher o formulário
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <p className="font-mono text-[11px] tracking-wider text-muted-foreground">
            {"// fala direto comigo, sem intermediário"}
          </p>
        </Reveal>

        <Reveal delay={0.12} className="relative lg:col-span-5">
          <figure className="relative mx-auto w-full max-w-sm lg:max-w-md">
            <div
              aria-hidden="true"
              className="binary-merge pointer-events-none absolute inset-0 opacity-50 dark:opacity-70"
            >
              <BinaryRain density={0.7} />
            </div>
            <Image
              src={cenaRei}
              alt="Peça de rei de xadrez roxa com fumaça na base"
              sizes="(max-width: 1024px) 384px, 448px"
              quality={90}
              className="king-merge relative aspect-[4/5] w-full object-cover object-center opacity-90 dark:opacity-100"
            />
            <figcaption className="relative mt-4 flex items-center justify-center gap-3 font-mono text-[11px] tracking-wider text-muted-foreground">
              <span>{"POST /fechar-projeto"}</span>
              <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-600 dark:text-emerald-300">
                {"→ 201 Created"}
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
