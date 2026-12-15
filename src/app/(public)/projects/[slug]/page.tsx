import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/supabase/public";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Layout } from "lucide-react";
import { toImageSrc } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const { projects } = await getProjectBySlug(slug);
  const project = projects?.[0];

  if (!project) {
    return { title: "Projeto não encontrado" };
  }

  const cover = toImageSrc(project.cover_image);

  return {
    title: `${project.title} | Fonsecae.dev`,
    description: project.short_description ?? undefined,
    openGraph: {
      images: cover ? [{ url: cover }] : undefined,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const { projects } = await getProjectBySlug(slug);
  const project = projects?.[0];

  if (!project) {
    notFound();
  }

  const technologies = project.technologies ?? [];
  const gallery = (project.gallery as string[] | null) ?? [];
  const cover = toImageSrc(project.cover_image);

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/projetos"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary mb-8"
        >
          <Layout className="h-4 w-4" /> Voltar aos projetos
        </Link>

        <div className="rounded-2xl border border-border bg-card overflow-hidden mb-12">
          {cover ? (
            <Image
              src={cover}
              alt={project.title}
              width={1200}
              height={630}
              className="object-cover w-full"
              priority
            />
          ) : (
            <div className="h-[400px] flex items-center justify-center border-border bg-muted">
              <span className="text-sm text-muted-foreground">Sem imagem de capa</span>
            </div>
          )}
        </div>

        <div className="flex flex-col lg:flex-row lg:gap-12">
          <div className="lg:w-1/3 space-y-6">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {project.category ?? "Sem categoria"}
              </Badge>
              <Badge variant="secondary" className="text-xs">
                {project.status === "published" ? "Publicado" : "Rascunho"}
              </Badge>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{project.title}</h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {project.short_description ?? ""}
            </p>

            {technologies.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                  Tecnologias
                </h3>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-input bg-background px-3 py-1 text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3">
              {project.demo_url && (
                <a
                  href={project.demo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  <ExternalLink className="h-4 w-4" /> Ver demonstração
                </a>
              )}
              {project.repository_url && (
                <a
                  href={project.repository_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                >
                  <Github className="h-4 w-4" /> Repositório
                </a>
              )}
            </div>
          </div>

          <div className="lg:w-2/3 space-y-8">
            <div className="prose prose-invert lg:prose-xl max-w-none">
              {project.description ? (
                <div
                  className="whitespace-pre-line"
                  dangerouslySetInnerHTML={{ __html: project.description }}
                />
              ) : (
                <p className="text-muted-foreground">Sem descrição detalhada.</p>
              )}
            </div>

            {gallery.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Galeria</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  {gallery
                    .map((url) => toImageSrc(url))
                    .filter(Boolean)
                    .map((src, i) => (
                      <div
                        key={i}
                        className="aspect-video rounded-xl border border-border overflow-hidden"
                      >
                        <Image
                          src={src!}
                          alt={`Galeria ${project.title}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
