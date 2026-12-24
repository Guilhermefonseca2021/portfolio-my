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
    <section id="projetos" className="relative px-6 py-24 lg:py-32 overflow-hidden">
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
                  ? "bg-primary text-primary-foreground shadow-glow"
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
                    ? "bg-primary text-primary-foreground shadow-glow"
                    : "border border-border bg-background hover:bg-secondary/50 text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {loading ? (
            <div className="lg:col-span-12 flex flex-col items-center justify-center py-24">
              <p className="text-muted">Carregando projetos...</p>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="lg:col-span-12 flex flex-col items-center justify-center py-24 text-center">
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
  const isFeatured = index % 3 === 0;
  const isWide = index % 3 === 1;
  const cover = toImageSrc(project.cover_image);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-border bg-card transition-colors duration-300 hover:border-primary/40",
        isFeatured ? "lg:col-span-6 min-h-[500px]" : "lg:col-span-3 min-h-[400px]",
        isWide ? "lg:col-span-3 min-h-[460px]" : ""
      )}
    >
      <div className="relative h-full">
        <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        {cover ? (
          <Image
            src={cover}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            priority={isFeatured}
          />
        ) : (
          <div className="h-full flex items-center justify-center border-border bg-muted">
            <span className="text-xs font-mono text-muted">Sem imagem</span>
          </div>
        )}
        {project.featured && (
          <span className="absolute top-4 left-4 z-10 rounded-full border border-border bg-background px-2.5 py-0.5 text-[10px] font-medium text-foreground">
            Destaque
          </span>
        )}
      </div>

      <div className="p-5 lg:p-6">
        <RouteLabel method="GET" path={`/projetos/${project.slug}`} className="mb-3" />
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="outline" className="text-[10px]">
            {project.category ?? "Sem categoria"}
          </Badge>
          {project.status === "published" && (
            <span className="flex h-2 w-2 items-center justify-center rounded-full bg-emerald-500 text-emerald-500 text-[10px]"></span>
          )}
        </div>
        <h3 className="text-lg lg:text-xl font-semibold leading-none tracking-tight mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-muted leading-relaxed line-clamp-2 mb-4">
          {project.short_description ?? ""}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border/50 bg-background px-2 py-1 text-[10px] font-medium text-muted transition-colors group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4">
          <Link
            href={`/projects/${project.slug}`}
            className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Ver projeto <span className="text-[10px]">▸</span>
          </Link>
          {project.repository_url && (
            <a
              href={project.repository_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              <Github className="h-3 w-3" /> Repositório
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}


