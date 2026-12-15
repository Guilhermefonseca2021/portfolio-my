import { getProjects } from "@/lib/supabase/public";
import { ProjectCard } from "@/components/projects/project-card";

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
        <h1 className="text-3xl font-bold tracking-tight mb-12">Projetos</h1>
        <div className="grid gap-6 md:grid-cols-3">
          {items.length > 0 ? (
            items.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : (
            <div className="col-span-3 py-24 text-center">
              <p className="text-muted-foreground">Nenhum projeto publicado ainda.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
