import ProjectForm from "@/components/admin/project-form";

export default function NewProjectPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Novo projeto</h1>
      <ProjectForm mode="create" />
    </div>
  );
}
