"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/input";
import { Textarea } from "@/components/ui/input";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { cn } from "@/lib/utils";
import { WHATSAPP_NUMBER_DISPLAY, WHATSAPP_URL } from "@/lib/contact";
import { createBrowserSupabaseClient } from "@/lib/supabase/browser";
import { RouteLabel } from "@/components/ui/route-label";

const CONTACT_ITEMS = [
  {
    label: "WhatsApp",
    value: WHATSAPP_NUMBER_DISPLAY,
    href: WHATSAPP_URL,
    icon: WhatsAppIcon,
  },
  {
    label: "E-mail",
    value: "contato@fonsecae.dev",
    href: "mailto:contato@fonsecae.dev",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "Guilhermefonseca2021",
    href: "https://github.com/Guilhermefonseca2021",
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "guilherme-fonseca",
    href: "https://www.linkedin.com/in/guilherme-fonseca-9a75241b9/",
    icon: Linkedin,
  },
] as const;

const PROJECT_TYPES = [
  "Site profissional",
  "Landing page",
  "Sistema / aplicação web",
  "Automação / integração",
  "Outro projeto",
] as const;

const EMPTY_FORM = {
  name: "",
  contact: "",
  projectType: "",
  message: "",
  website: "", // honeypot anti-spam: humano não vê nem preenche
};

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (formData.name.trim().length < 2) {
      newErrors.name = "Informe seu nome.";
    }
    const contact = formData.contact.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const isWhatsApp = contact.replace(/\D/g, "").length >= 10;
    if (!contact) {
      newErrors.contact = "Informe seu e-mail ou WhatsApp.";
    } else if (!isEmail && !isWhatsApp) {
      newErrors.contact = "Informe um e-mail válido ou um WhatsApp com DDD.";
    }
    if (!formData.projectType) {
      newErrors.projectType = "Selecione o tipo de projeto.";
    }
    if (formData.message.trim().length < 10) {
      newErrors.message = "Conte um pouco mais sobre o projeto (mín. 10 caracteres).";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Bot preencheu o campo invisível: finge sucesso e não salva nada.
    if (formData.website) {
      setStatus("success");
      setFormData(EMPTY_FORM);
      return;
    }

    setSaving(true);
    setStatus("idle");
    setErrorMessage("");

    try {
      if (
        !process.env.NEXT_PUBLIC_SUPABASE_URL ||
        !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      ) {
        throw new Error("supabase-env-missing");
      }

      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase.from("contact_leads").insert({
        name: formData.name.trim(),
        contact: formData.contact.trim(),
        project_type: formData.projectType,
        message: formData.message.trim(),
        source: "portfolio",
      });

      if (error) throw error;

      setStatus("success");
      setFormData(EMPTY_FORM);
    } catch (err) {
      // Tabela ainda não criada em produção (migration não rodada):
      // erro claro pro visitante, sem quebrar a página.
      const code =
        err && typeof err === "object" && "code" in err
          ? String((err as { code?: unknown }).code ?? "")
          : "";
      const message = err instanceof Error ? err.message : "";
      const tableMissing =
        code === "42P01" ||
        code === "PGRST205" ||
        message.includes("contact_leads") ||
        message === "supabase-env-missing";

      setErrorMessage(
        tableMissing
          ? "O formulário ainda está sendo ativado por aqui. Pra não esperar, chama direto no WhatsApp que eu respondo por lá."
          : "Não consegui salvar sua mensagem agora. Tenta de novo em instantes ou chama direto no WhatsApp."
      );
      setStatus("error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="contato" className="relative px-6 py-20 lg:py-28 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Contact info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <RouteLabel method="POST" path="/contato" />
              <h2 className="font-display text-5xl font-bold leading-[1.02] tracking-tight lg:text-6xl">
                Vamos construir{" "}
                <em className="font-serif italic font-normal text-primary">algo relevante?</em>
              </h2>
              <p className="text-lg lg:text-xl leading-relaxed text-muted max-w-md">
                Tem um projeto em mente ou precisa de uma solução digital?
                Vamos conversar sobre como transformar sua ideia em um produto
                funcional.
              </p>
            </div>

            <div className="border-t border-border">
              {CONTACT_ITEMS.map((item) => {
                const external = item.href.startsWith("http");
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 border-b border-border py-5 transition-colors hover:text-primary"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <item.icon />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted uppercase tracking-wider">
                        {item.label}
                      </p>
                      <p className="text-sm text-foreground">{item.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Contact form — salva no Supabase (contact_leads) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-border bg-card p-6 shadow-md sm:p-8 lg:p-10"
            >
              <div className="space-y-6">
                {status === "success" && (
                  <div
                    role="status"
                    className="rounded-lg border border-primary/50 bg-primary/10 p-4 text-primary text-sm"
                  >
                    Mensagem recebida com sucesso! Entrarei em contato pelo
                    e-mail ou WhatsApp que você informou.
                  </div>
                )}
                {status === "error" && (
                  <div
                    role="alert"
                    className="space-y-3 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive text-sm"
                  >
                    <p>{errorMessage}</p>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-2 text-sm font-semibold text-[#06281a] transition-all duration-200 hover:brightness-110 active:scale-95"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      Chamar no WhatsApp {WHATSAPP_NUMBER_DISPLAY}
                    </a>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nome completo</Label>
                      <Input
                        id="name"
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Seu nome"
                        className={cn(
                          "input-base",
                          errors.name && "border-destructive focus:ring-destructive"
                        )}
                      />
                      {errors.name && (
                        <p className="text-xs text-destructive">{errors.name}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact">E-mail ou WhatsApp</Label>
                      <Input
                        id="contact"
                        type="text"
                        autoComplete="email"
                        value={formData.contact}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            contact: e.target.value,
                          }))
                        }
                        placeholder="seu@email.com ou (83) 99999-9999"
                        className={cn(
                          "input-base",
                          errors.contact && "border-destructive focus:ring-destructive"
                        )}
                      />
                      {errors.contact && (
                        <p className="text-xs text-destructive">{errors.contact}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="projectType">Tipo de projeto / serviço</Label>
                    <select
                      id="projectType"
                      value={formData.projectType}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          projectType: e.target.value,
                        }))
                      }
                      className={cn(
                        "input-base appearance-none",
                        !formData.projectType && "text-muted",
                        errors.projectType &&
                          "border-destructive focus:ring-destructive"
                      )}
                    >
                      <option value="" disabled>
                        Selecione o que você precisa
                      </option>
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p className="text-xs text-destructive">{errors.projectType}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Mensagem</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Conte um pouco sobre o seu projeto..."
                      className={cn(
                        "input-base",
                        errors.message && "border-destructive focus:ring-destructive"
                      )}
                    />
                    {errors.message && (
                      <p className="text-xs text-destructive">{errors.message}</p>
                    )}
                  </div>

                  {/* Honeypot anti-spam (invisível pra humanos) */}
                  <div aria-hidden="true" className="hidden">
                    <label htmlFor="website">Não preencha este campo</label>
                    <input
                      id="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          website: e.target.value,
                        }))
                      }
                    />
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-border bg-background/70">
                    <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
                      <span className="font-mono text-[11px] text-muted-foreground">request.json</span>
                      <RouteLabel method="POST" path="/contato" />
                    </div>
                    <pre
                      aria-live="polite"
                      className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-muted-foreground"
                    >
{`{
  "nome": ${JSON.stringify(formData.name)},
  "contato": ${JSON.stringify(formData.contact)},
  "tipo_projeto": ${JSON.stringify(formData.projectType)},
  "mensagem": ${JSON.stringify(formData.message)},
  "status": ${JSON.stringify(saving ? "enviando…" : status === "success" ? "201 Created" : status === "error" ? "erro — chama no WhatsApp" : "aguardando envio")}
}`}
                    </pre>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={saving}
                    className="w-full flex items-center justify-center gap-2"
                  >
                    {saving ? (
                      <>
                        <span className="flex h-4 w-4 items-center justify-center rounded-full border border-current border-white/50 p-px animate-spin"></span>
                        Enviando...
                      </>
                    ) : (
                      <>
                        Enviar mensagem
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                  <p className="text-center font-mono text-[11px] tracking-wider text-muted-foreground">
                    {"// sua mensagem fica salva e eu retorno pelo contato informado"}
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
