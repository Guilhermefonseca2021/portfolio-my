"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { ExternalLink, Github } from "lucide-react";
import { getProjects } from "@/lib/supabase/public";
import type { ProjectRow } from "@/types/database";
import { Badge } from "@/components/ui/badge";
import { cn, toImageSrc } from "@/lib/utils";
import { RouteLabel } from "@/components/ui/route-label";

const INITIAL_FILTER = "todos";

export default function ProjectsSection() {
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [filter, setFilter] = useState<string>(INITIAL_FILTER);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<string[]>([]);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      const { projects: data, error } = await getProjects();
      if (error) throw error;
      const rows = data ?? [];
      setProjects(rows);
      const cats = [
        ...new Set(rows.map((p) => p.category).filter(Boolean)),
      ] as string[];
      setCategories(cats);
    } catch {
      setProjects([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const filteredProjects = projects.filter((p) => {
    if (filter === INITIAL_FILTER) return true;
    return p.category === filter;
  });

  return (
    <section id="projetos" className="relative px-6 py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
          <div className="space-y-4">
            <RouteLabel method="GET" path="/projetos" status="200 OK" />
            <h2 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight lg:text-7xl">
              <span className="gradient-name">Projetos</span>
            </h2>
            <p className="text-lg text-muted">
              Trabalhos desenvolvidos com foco em arquitetura, performance e
              qualidade de engenharia.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter(INITIAL_FILTER)}
              className={cn(
                "rounded-full px-4 py-2 font-mono text-xs font-medium transition-all duration-200",
                filter === INITIAL_FILTER
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-background hover:bg-secondary/50 text-foreground"
              )}
            >
              Todos
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "rounded-full px-4 py-2 font-mono text-xs font-medium transition-all duration-200",
                  filter === cat
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-background hover:bg-secondary/50 text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 md:col-span-2 lg:col-span-3">
              <p className="text-muted">Carregando projetos...</p>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center md:col-span-2 lg:col-span-3">
              <p className="text-muted">Nenhum projeto encontrado nesta categoria.</p>
            </div>
          ) : (
            filteredProjects.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
              />
            ))
          )}
        </div>

        {filteredProjects.length > 0 && (
          <div className="mt-16 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline transition-colors"
            >
              Ver todos os projetos <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: ProjectRow;
  index: number;
}) {
  const technologies = (project.technologies ?? []).slice(0, 6);
  const isFeatured = index === 0;
  const cover = toImageSrc(project.cover_image);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-primary/40",
        isFeatured && "md:col-span-2"
      )}
    >
      {/* Capa real do projeto em moldura discreta, proporção fixa */}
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
            <span className="font-mono text-xs text-muted-foreground">Sem imagem</span>
          </div>
        )}
        {project.featured && (
          <span className="absolute left-4 top-4 rounded-full border border-border bg-background/90 px-2.5 py-0.5 text-[10px] font-medium text-foreground">
            Destaque
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <RouteLabel method="GET" path={`/projetos/${project.slug}`} className="mb-3" />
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
        <h3 className="mb-2 font-display text-xl font-bold leading-tight tracking-tight transition-colors group-hover:text-primary">
          {project.title}
        </h3>
        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {project.short_description ?? ""}
        </p>

        <div className="mb-5 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-border/60 pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            Ver projeto →
          </Link>
          {project.repository_url && (
            <a
              href={project.repository_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="h-3.5 w-3.5" /> Repositório
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
