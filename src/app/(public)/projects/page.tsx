import { getProjects } from "@/lib/supabase/public";
import { ProjectCard } from "@/components/projects/project-card";
import { RouteLabel } from "@/components/ui/route-label";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Projetos",
  description: "Galeria de projetos desenvolvidos por Fonsecae.dev.",
};

export default async function ProjectsPage() {
  const { projects } = await getProjects();
  const items = projects ?? [];

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <RouteLabel method="GET" path="/projetos" status="200 OK" className="mb-5" />
        <h1 className="font-display text-6xl font-bold uppercase leading-[0.95] tracking-tight lg:text-8xl">
          <span className="gradient-name">Projetos</span>
        </h1>
        <p className="mb-14 mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Trabalhos desenvolvidos com foco em arquitetura, performance e
          qualidade de engenharia.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.length > 0 ? (
            items.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-border px-6 py-24 text-center md:col-span-2 lg:col-span-3">
              <p className="text-muted-foreground">Nenhum projeto publicado ainda.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
