import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/session";
import { getProjectById } from "@/lib/supabase/public";
import ProjectForm from "@/components/admin/project-form";

export default async function EditProjectPage({
  params,
}: {
  params: { id: string };
}) {
  const admin = await getAdminSession();
  if (!admin) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const { project } = await getProjectById(id);
  if (!project) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Editar projeto</h1>
      <ProjectForm
        mode="edit"
        projectId={project.id}
        defaultValues={{
          title: project.title,
          slug: project.slug,
          short_description: project.short_description ?? "",
          description: project.description ?? "",
          category: project.category ?? "",
          technologies: (project.technologies ?? []).join(", "),
          demo_url: project.demo_url ?? "",
          repository_url: project.repository_url ?? "",
          status: project.status as "published" | "draft",
          featured: project.featured,
          cover_image: project.cover_image,
          gallery: (project.gallery as string[]) ?? [],
        }}
      />
    </div>
  );
}
