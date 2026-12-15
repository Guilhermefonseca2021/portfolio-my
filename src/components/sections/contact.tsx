"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Smartphone, Github, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/input";
import { Textarea } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const CONTACT_ITEMS = [
  {
    label: "E-mail",
    value: "contato@fonsecae.dev",
    href: "mailto:contato@fonsecae.dev",
    icon: Mail,
  },
  {
    label: "WhatsApp",
    value: "(83) 99812-9695",
    href: "https://wa.me/5583998129695",
    icon: Smartphone,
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

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Nome é obrigatório.";
    if (!formData.email.trim()) newErrors.email = "E-mail é obrigatório.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "E-mail inválido.";
    }
    if (!formData.subject.trim()) newErrors.subject = "Assunto é obrigatório.";
    if (!formData.message.trim()) newErrors.message = "Mensagem é obrigatória.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    setStatus("idle");

    try {
      // Simulate form submission - in production, this would call an API
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const mailto = `mailto:contato@fonsecae.dev?subject=${encodeURIComponent(
        formData.subject
      )}&body=${encodeURIComponent(
        `Nome: ${formData.name}\nE-mail: ${formData.email}\n\n${formData.message}`
      )}`;
      window.location.href = mailto;

      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="contato" className="relative px-6 py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left: Contact info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-52 font-bold leading-[1.05] tracking-tight">
                Vamos construir<span className="text-primary"> algo relevante?</span>
              </h2>
              <p className="text-lg lg:text-xl leading-relaxed text-muted max-w-md">
                Tem um projeto em mente ou precisa de uma solução digital?
                Vamos conversar sobre como transformar sua ideia em um produto
                funcional.
              </p>
            </div>

            <div className="space-y-6">
              {CONTACT_ITEMS.map((item) => {
                const external = item.href.startsWith("http");
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 rounded-lg border border-border bg-background p-6 hover:bg-primary/5 hover:border-primary/30 transition-all duration-200"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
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

          {/* Right: Contact form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-border bg-card p-8 lg:p-12 shadow-xl"
            >
              <div className="space-y-6">
                {status === "success" && (
                  <div className="rounded-lg border border-primary/50 bg-primary/10 p-4 text-primary text-sm">
                    Mensagem enviada com sucesso! Entrarei em contato em breve.
                  </div>
                )}
                {status === "error" && (
                  <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive text-sm">
                    Erro ao enviar a mensagem. Tente novamente ou use o e-mail
                    diretamente.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nome completo</Label>
                      <Input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Guilherme Fonseca"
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
                      <Label htmlFor="email">E-mail</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="seu@email.com"
                        className={cn(
                          "input-base",
                          errors.email && "border-destructive focus:ring-destructive"
                        )}
                      />
                      {errors.email && (
                        <p className="text-xs text-destructive">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Assunto</Label>
                    <Input
                      id="subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          subject: e.target.value,
                        }))
                      }
                      placeholder="Consulta sobre projeto"
                      className={cn(
                        "input-base",
                        errors.subject && "border-destructive focus:ring-destructive"
                      )}
                    />
                    {errors.subject && (
                      <p className="text-xs text-destructive">{errors.subject}</p>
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

                  <Button
                    type="submit"
                    size="lg"
                    disabled={saving}
                    className="w-full flex items-center justify-center gap-2 shadow-glow"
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
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}


