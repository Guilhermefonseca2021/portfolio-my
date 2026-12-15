import { getAdminProjects } from "@/lib/supabase/admin";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardPage() {
  const { projects } = await getAdminProjects();
  const items = projects ?? [];

  const stats = [
    { label: "Total de projetos", value: items.length },
    { label: "Publicados", value: items.filter((p) => p.status === "published").length },
    { label: "Rascunhos", value: items.filter((p) => p.status === "draft").length },
    { label: "Destaque", value: items.filter((p) => p.featured).length },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Gerencie seu portfólio aqui.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Projetos recentes</h2>
        <a href="/admin/projects/new" className="text-sm font-medium text-primary hover:underline">
          Cadastrar projeto →
        </a>
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-muted-foreground">
                <th className="p-4">Projeto</th>
                <th className="p-4">Categoria</th>
                <th className="p-4">Status</th>
                <th className="p-4">Destaque</th>
                <th className="p-4">Criado em</th>
              </tr>
            </thead>
            <tbody>
              {items.slice(0, 8).map((project) => (
                <tr key={project.id} className="border-b last:border-0">
                  <td className="p-4">
                    <a
                      href={`/admin/projects/${project.id}/edit`}
                      className="font-medium hover:text-primary"
                    >
                      {project.title}
                    </a>
                  </td>
                  <td className="p-4">{project.category ?? "—"}</td>
                  <td className="p-4">
                    {project.status === "published" ? "Publicado" : "Rascunho"}
                  </td>
                  <td className="p-4">{project.featured ? "Sim" : "Não"}</td>
                  <td className="p-4">
                    {project.created_at ? new Date(project.created_at).toLocaleDateString("pt-BR") : "—"}
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-muted-foreground">
                    Nenhum projeto cadastrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
