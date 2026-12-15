"use client";

import * as React from "react";
import { useCallback, useEffect, useState } from "react";
import { getSiteSettings } from "@/lib/supabase/public";
import { updateSiteSettings } from "@/lib/supabase/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/input";

type SettingsValues = {
  professional_name: string;
  headline: string;
  biography: string;
  email: string;
  whatsapp: string;
  github: string;
  linkedin: string;
  instagram: string;
};

export default function SettingsPage() {
  const [values, setValues] = useState<SettingsValues>({
    professional_name: "",
    headline: "",
    biography: "",
    email: "",
    whatsapp: "",
    github: "",
    linkedin: "",
    instagram: "",
  });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const { settings } = await getSiteSettings();
    const s: Record<string, unknown> = settings ?? {};
    setValues({
      professional_name: String(s.professional_name ?? ""),
      headline: String(s.headline ?? ""),
      biography: String(s.biography ?? ""),
      email: String(s.email ?? ""),
      whatsapp: String(s.whatsapp ?? ""),
      github: String(s.github ?? ""),
      linkedin: String(s.linkedin ?? ""),
      instagram: String(s.instagram ?? ""),
    });
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatus("idle");
    const payload: Record<string, unknown> = {};
    for (const key of Object.keys(values) as (keyof SettingsValues)[]) {
      const v = values[key];
      if (v !== "") payload[key] = v;
    }
    const result = await updateSiteSettings(payload);
    setSaving(false);
    if (result.error) {
      setStatus("error");
      setMessage(result.error);
    } else {
      setStatus("success");
      setMessage("Configurações salvas com sucesso.");
      setTimeout(() => setStatus("idle"), 2000);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Configurações do site</h1>
      <p className="mb-6 text-muted-foreground">
        Informações editáveis do portfólio. Alterações refletem imediatamente
        nas seções públicas.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Label>Nome profissional</Label>
          <Input
            id="professional_name"
            value={values.professional_name}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, professional_name: e.target.value }))
            }
            className="w-full"
            placeholder="Fonsecae.dev"
          />
        </div>
        <div>
          <Label>Headline</Label>
          <Input
            id="headline"
            value={values.headline}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, headline: e.target.value }))
            }
            className="w-full"
            placeholder="Desenvolvedor Full Stack"
          />
        </div>
        <div>
          <Label>Biografia</Label>
          <textarea
            id="biography"
            value={values.biography}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, biography: e.target.value }))
            }
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:ring-2 focus-visible:ring-ring"
            rows={5}
          />
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <Label>E-mail</Label>
            <Input
              id="email"
              type="email"
              value={values.email}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, email: e.target.value }))
              }
              className="w-full"
              placeholder="contato@fonsecae.dev"
            />
          </div>
          <div>
            <Label>WhatsApp</Label>
            <Input
              id="whatsapp"
              value={values.whatsapp}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, whatsapp: e.target.value }))
              }
              className="w-full"
              placeholder="+55 11 99999-9999"
            />
          </div>
          <div>
            <Label>GitHub</Label>
            <Input
              id="github"
              value={values.github}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, github: e.target.value }))
              }
              className="w-full"
              placeholder="https://github.com/usuario"
            />
          </div>
          <div>
            <Label>LinkedIn</Label>
            <Input
              id="linkedin"
              value={values.linkedin}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, linkedin: e.target.value }))
              }
              className="w-full"
              placeholder="https://linkedin.com/in/usuario"
            />
          </div>
          <div>
            <Label>Instagram</Label>
            <Input
              id="instagram"
              value={values.instagram}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, instagram: e.target.value }))
              }
              className="w-full"
              placeholder="https://instagram.com/usuario"
            />
          </div>
        </div>

        {status === "error" && (
          <div className="rounded-md border border-destructive/50 bg-destructive/10 p-3 text-xs text-destructive">
            {message}
          </div>
        )}
        {status === "success" && (
          <div className="rounded-md border border-green-500/50 bg-green-500/10 p-3 text-xs text-green-600 dark:text-green-400">
            {message}
          </div>
        )}

        <div className="flex gap-3">
          <Button type="submit" disabled={saving}>
            {saving ? "Salvando..." : "Salvar alterações"}
          </Button>
        </div>
      </form>
    </div>
  );
}
