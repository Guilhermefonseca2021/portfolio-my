import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/supabase/public";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { RouteLabel } from "@/components/ui/route-label";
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
    <section className="px-6 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/projects"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Voltar aos projetos
        </Link>

        {/* Cabeçalho editorial: rota, título e resumo antes da capa */}
        <header className="max-w-3xl">
          <RouteLabel method="GET" path={`/projetos/${project.slug}`} status="200 OK" className="mb-5" />
          <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight lg:text-6xl">
            {project.title}
          </h1>
          {project.short_description && (
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground lg:text-xl">
              {project.short_description}
            </p>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="text-[10px]">
              {project.category ?? "Sem categoria"}
            </Badge>
            <Badge variant="secondary" className="text-[10px]">
              {project.status === "published" ? "Publicado" : "Rascunho"}
            </Badge>
          </div>
        </header>

        {/* Capa real em moldura discreta, proporção consistente */}
        <figure className="relative mt-12 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-muted/20">
          {cover ? (
            <Image
              src={cover}
              alt={project.title}
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover object-center"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <span className="font-mono text-sm text-muted-foreground">
                Sem imagem de capa
              </span>
            </div>
          )}
        </figure>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {project.description ? (
              <div
                className="max-w-none whitespace-pre-line text-base leading-relaxed text-foreground/90 [&_a]:text-primary [&_a]:underline [&_h2]:mb-3 [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_p]:mb-4"
                dangerouslySetInnerHTML={{ __html: project.description }}
              />
            ) : (
              <p className="text-muted-foreground">Sem descrição detalhada.</p>
            )}

            {gallery.length > 0 && (
              <div className="mt-14">
                <h2 className="mb-5 font-display text-2xl font-bold tracking-tight">
                  Galeria
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {gallery
                    .map((url) => toImageSrc(url))
                    .filter(Boolean)
                    .map((src, i) => (
                      <figure
                        key={i}
                        className="relative aspect-video overflow-hidden rounded-xl border border-border bg-muted/20"
                      >
                        <Image
                          src={src!}
                          alt={`Galeria ${project.title} — imagem ${i + 1}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover object-center"
                        />
                      </figure>
                    ))}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-8 lg:sticky lg:top-28">
              {technologies.length > 0 && (
                <div className="border-t border-border pt-6">
                  <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {"// tecnologias"}
                  </h2>
                  <ul className="flex flex-wrap gap-2">
                    {technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-foreground/85"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(project.demo_url || project.repository_url) && (
                <div className="border-t border-border pt-6">
                  <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {"// links"}
                  </h2>
                  <div className="flex flex-col gap-3">
                    {project.demo_url && (
                      <a
                        href={project.demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                      >
                        <ExternalLink className="h-4 w-4" /> Ver demonstração
                      </a>
                    )}
                    {project.repository_url && (
                      <a
                        href={project.repository_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-input px-6 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-primary/5"
                      >
                        <Github className="h-4 w-4" /> Repositório
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
