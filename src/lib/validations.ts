import { z } from "zod";

export const projectFormSchema = z.object({
  title: z.string().min(2, "O título deve ter pelo menos 2 caracteres.").max(120),
  slug: z
    .string()
    .min(2, "O slug deve ter pelo menos 2 caracteres.")
    .max(120)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use apenas letras minúsculas, números e hífens.",
    ),
  short_description: z.string().max(300).optional().or(z.literal("")),
  description: z.string().min(10, "A descrição completa é obrigatória."),
  category: z.string().min(1, "Selecione uma categoria."),
  technologies: z.string().min(1, "Informe ao menos uma tecnologia."),
  status: z.enum(["published", "draft"]),
  featured: z.boolean().default(false),
  demo_url: z.string().url("URL de demonstração inválida.").optional().or(z.literal("")),
  repository_url: z.string().url("URL do repositório inválida.").optional().or(z.literal("")),
});

export type ProjectFormValues = z.infer<typeof projectFormSchema>;

export const siteSettingsSchema = z.object({
  professional_name: z.string().min(2).max(120).optional(),
  headline: z.string().max(200).optional(),
  biography: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  whatsapp: z.string().optional(),
  github: z.string().url().optional().or(z.literal("")),
  linkedin: z.string().url().optional().or(z.literal("")),
  instagram: z.string().url().optional().or(z.literal("")),
});

export type SiteSettingsValues = z.infer<typeof siteSettingsSchema>;
