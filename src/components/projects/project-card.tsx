import Link from "next/link";
import Image from "next/image";
import type { ProjectRow } from "@/types/database";
import { Badge } from "@/components/ui/badge";
import { toImageSrc } from "@/lib/utils";

export function ProjectCard({ project }: { project: ProjectRow }) {
  const technologies = (project.technologies ?? []).slice(0, 4);
  const cover = toImageSrc(project.cover_image);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/40">
      {/* Capa real em moldura discreta, proporção consistente */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted/20">
        {cover ? (
          <Image
            src={cover}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="font-mono text-xs text-muted-foreground">
              Sem capa
            </span>
          </div>
        )}
        {project.featured && (
          <span className="absolute left-4 top-4 rounded-full border border-border bg-background/90 px-2.5 py-0.5 text-[10px] font-medium text-foreground">
            Destaque
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-2">
          <Badge variant="outline" className="text-[10px]">
            {project.category ?? "Sem categoria"}
          </Badge>
          {project.status === "published" && (
            <span
              aria-label="Publicado"
              className="h-2 w-2 rounded-full bg-emerald-500"
            />
          )}
        </div>
        <h2 className="font-display text-xl font-bold leading-tight tracking-tight">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors group-hover:text-primary"
          >
            {project.title}
          </Link>
        </h2>
        {project.short_description && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {project.short_description}
          </p>
        )}
        {technologies.length > 0 && (
          <div className="mb-5 mt-4 flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
        <div className="mt-auto border-t border-border/60 pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            Ver projeto →
          </Link>
        </div>
      </div>
    </article>
  );
}
