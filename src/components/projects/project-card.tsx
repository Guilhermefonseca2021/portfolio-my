import Link from "next/link";
import Image from "next/image";
import type { ProjectRow } from "@/types/database";
import { Badge } from "@/components/ui/badge";
import { toImageSrc } from "@/lib/utils";

export function ProjectCard({ project }: { project: ProjectRow }) {
  const technologies = (project.technologies ?? []).slice(0, 4);
  const cover = toImageSrc(project.cover_image);

  return (
    <article
      className="group rounded-xl border border-border bg-card overflow-hidden transition-colors hover:border-primary/50"
    >
      <div className="relative h-48 overflow-hidden">
        {cover ? (
          <Image
            src={cover}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
            priority
          />
        ) : (
          <div className="h-full flex items-center justify-center border-border bg-muted">
            <span className="text-xs text-muted-foreground">Sem capa</span>
          </div>
        )}
        {project.featured && (
          <span className="absolute top-2 left-2 rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-semibold">
            Destaque
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="outline" className="text-xs">
            {project.category ?? "Sem categoria"}
          </Badge>
          {project.status === "published" && (
            <Badge variant="secondary" className="text-xs">
              Publicado
            </Badge>
          )}
        </div>
        <Link
          href={`/projetos/${project.slug}`}
          className="text-xl font-semibold group-hover:text-primary transition-colors"
        >
          {project.title}
        </Link>
        {project.short_description && (
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
            {project.short_description}
          </p>
        )}
        {technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border/50 bg-background px-2.5 py-0.5 text-[10px] font-medium text-muted transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
