"use client";

import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import {
  createProject,
  updateProject,
} from "@/lib/supabase/admin";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/input";

type Mode = "create" | "edit";

type FormValues = {
  title: string;
  slug: string;
  short_description: string;
  description: string;
  category: string;
  technologies: string;
  demo_url: string;
  repository_url: string;
  status: "published" | "draft";
  featured: boolean;
};

type GalleryItem = {
  id: string;
  file: File | null;
  preview: string;
  isExisting: boolean;
  supabasePath?: string;
};

interface ProjectFormProps {
  mode: Mode;
  projectId?: string;
  defaultValues?: Partial<FormValues> & {
    cover_image: string | null;
    gallery: string[];
  };
}

export default function ProjectForm({
  mode,
  projectId,
  defaultValues,
}: ProjectFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<FormValues>({
    title: "",
    slug: "",
    short_description: "",
    description: "",
    category: "",
    technologies: "",
    demo_url: "",
    repository_url: "",
    status: "draft",
    featured: false,
    ...defaultValues,
  });
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(
    defaultValues?.cover_image ?? null,
  );
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() => {
    if (defaultValues?.gallery?.length) {
      return defaultValues.gallery.map((path, i) => ({
        id: `existing-${i}`,
        file: null,
        preview: path,
        isExisting: true,
        supabasePath: path,
      }));
    }
    return [];
  });
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const initialCoverRef = useRef(defaultValues?.cover_image ?? null);

  useEffect(() => {
    if (defaultValues) {
      setValues((prev) => ({ ...prev, ...defaultValues }));
      setCoverPreview(defaultValues.cover_image ?? null);
      setGalleryItems(
        defaultValues.gallery.map((path, i) => ({
          id: `existing-${i}`,
          file: null,
          preview: path,
          isExisting: true,
          supabasePath: path,
        })),
      );
      initialCoverRef.current = defaultValues.cover_image ?? null;
    }
  }, [defaultValues]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("idle");

    const files = galleryItems
      .filter((item) => !item.isExisting && item.file)
      .map((item) => item.file!);

    if (mode === "create") {
      const result = await createProject(values, coverFile, files);
      if (result.error) {
        setStatus("error");
        setMessage(result.error);
      } else {
        setStatus("success");
        setMessage("Projeto criado com sucesso.");
        setTimeout(() => router.push("/admin/projects"), 1200);
      }
    } else {
      const existingPaths = defaultValues?.gallery ?? [];
      const keepPaths = galleryItems
        .filter((item) => item.isExisting)
        .map((item) => item.supabasePath!)
        .filter((p): p is string => Boolean(p));
      const remove = existingPaths.filter((p) => !keepPaths.includes(p));

      const result = await updateProject(
        projectId!,
        values,
        coverFile,
        files,
        remove,
      );
      if (result.error) {
        setStatus("error");
        setMessage(result.error);
      } else {
        setStatus("success");
        setMessage("Projeto atualizado com sucesso.");
        setTimeout(() => router.push("/admin/projects"), 1200);
      }
    }
  }

  function handleInputChange(
    name: keyof FormValues,
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const target = e.target as HTMLInputElement & { checked?: boolean };
    const val = name === "featured" ? target.checked : target.value;
    setValues((prev) => ({ ...prev, [name]: val }));
  }

  function handleCoverChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setCoverFile(file);
    setCoverPreview(file ? URL.createObjectURL(file) : initialCoverRef.current ?? null);
  }

  function handleGalleryAdd(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    const now = Date.now();
    const added = files.map((file, i) => {
      const preview = URL.createObjectURL(file);
      return {
        id: `new-${now}-${i}`,
        file,
        preview,
        isExisting: false,
      } as GalleryItem;
    });
    setGalleryItems((prev) => [...prev, ...added]);
    e.target.value = "";
  }

  function removeGalleryItem(id: string) {
    setGalleryItems((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item?.preview?.startsWith("blob:")) {
        URL.revokeObjectURL(item.preview);
      }
      return prev.filter((i) => i.id !== id);
    });
  }

  function removeCover() {
    setCoverFile(null);
    setCoverPreview(initialCoverRef.current ?? null);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <div className="lg:col-span-4 space-y-4">
          <div>
            <Label>Título</Label>
            <Input
              id="title"
              value={values.title}
              onChange={(e) => handleInputChange("title", e)}
              required
              className="w-full"
              placeholder="Ex: Loja virtual com Next.js"
            />
          </div>
          <div>
            <Label>Slug</Label>
            <Input
              id="slug"
              value={values.slug}
              onChange={(e) => handleInputChange("slug", e)}
              required
              className="w-full"
              placeholder="loja-virtual-nextjs"
            />
          </div>
          <div>
            <Label>Descrição curta</Label>
            <textarea
              id="short_description"
              value={values.short_description}
              onChange={(e) => handleInputChange("short_description", e)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:ring-2 focus-visible:ring-ring"
              rows={3}
              placeholder="Resumo do projeto..."
            />
          </div>
          <div>
            <Label>Descrição completa</Label>
            <textarea
              id="description"
              value={values.description}
              onChange={(e) => handleInputChange("description", e)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:ring-2 focus-visible:ring-ring font-mono text-sm"
              rows={10}
              placeholder="Detalhes do projeto..."
            />
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div>
            <Label>Categoria</Label>
            <Input
              id="category"
              value={values.category}
              onChange={(e) => handleInputChange("category", e)}
              className="w-full"
              placeholder="Ex: E-commerce"
            />
          </div>
          <div>
            <Label>Tecnologias (separadas por vírgula)</Label>
            <Input
              id="technologies"
              value={values.technologies}
              onChange={(e) => handleInputChange("technologies", e)}
              className="w-full"
              placeholder="React, Next.js, Tailwind, PostgreSQL"
            />
          </div>
          <div>
            <Label>URL de demonstração</Label>
            <Input
              id="demo_url"
              value={values.demo_url}
              onChange={(e) => handleInputChange("demo_url", e)}
              className="w-full"
              placeholder="https://demo.com"
            />
          </div>
          <div>
            <Label>URL do repositório</Label>
            <Input
              id="repository_url"
              value={values.repository_url}
              onChange={(e) => handleInputChange("repository_url", e)}
              className="w-full"
              placeholder="https://github.com/usuario/repo"
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              id="featured"
              type="checkbox"
              checked={values.featured}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, featured: e.target.checked }))
              }
              className="rounded border-input bg-background text-primary focus:ring-primary"
            />
            <Label htmlFor="featured" className="ml-2 text-sm">
              Destaque na página inicial
            </Label>
          </div>
          <div className="pt-2">
            <Label>Status</Label>
            <select
              id="status"
              value={values.status}
              onChange={(e) => handleInputChange("status", e)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="draft">Rascunho</option>
              <option value="published">Publicado</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <div className="lg:col-span-4">
          <div className="space-y-3">
            <Label>Imagem de capa</Label>
            <input
              type="file"
              accept="image/*"
              onChange={handleCoverChange}
              className="block w-full text-sm text-muted-foreground"
            />
            <div className="relative">
              {coverPreview && (
                <Image
                  src={coverPreview}
                  alt="Capa"
                  width={300}
                  height={200}
                  className="rounded-md object-cover"
                  style={{ objectFit: "cover" }}
                />
              )}
              {coverFile && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={removeCover}
                  className="absolute top-2 right-2 bg-red-900/90 text-white rounded p-1"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-3">
          <div>
            <Label>Imagens adicionais da galeria</Label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleGalleryAdd}
              className="block w-full text-sm text-muted-foreground"
            />
          </div>
          {galleryItems.length > 0 && (
            <div>
              <Label className="text-sm font-medium mb-2">Galeria</Label>
              <div className="grid gap-3">
                {galleryItems.map((item) => (
                  <div key={item.id} className="relative group">
                    <Image
                      src={item.preview}
                      alt={`Galeria ${item.id}`}
                      width={160}
                      height={120}
                      className="rounded-md object-cover"
                      style={{ objectFit: "cover" }}
                    />
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => removeGalleryItem(item.id)}
                      className="absolute top-1 right-1 bg-red-900/90 text-white rounded p-1"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between">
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
          <Button type="reset">Limpar</Button>
          <SubmitButton mode={mode} />
        </div>
      </div>
    </form>
  );
}

function SubmitButton({ mode }: { mode: Mode }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Salvando..." : mode === "create" ? "Criar projeto" : "Atualizar projeto"}
    </Button>
  );
}
