"use client";

import { useCallback, useEffect, useState } from "react";
import {
  deleteProject,
  getAdminProjects,
  toggleFeatured,
  toggleProjectStatus,
} from "@/lib/supabase/admin";
import { Button } from "@/components/ui/button";

type ProjectRow = {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  status: string;
  featured: boolean;
  created_at: string | null;
};

export default function ProjectsListPage() {
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const { projects: data, error } = await getAdminProjects();
    if (!error && data) {
      setProjects(
        data.map((p) => ({
          id: p.id,
          title: p.title,
          slug: p.slug,
          category: p.category,
          status: p.status,
          featured: p.featured,
          created_at: p.created_at,
        })),
      );
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = (id: string) => {
    if (!window.confirm("Tem certeza que deseja excluir este projeto?")) {
      return;
    }
    deleteProject(id).then(() => load());
  };

  if (loading) {
    return (
      <div className="px-6 py-24">
        <div className="flex gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-8 w-48 flex-1 rounded bg-[#0ea5e920] animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Gerenciamento de projetos</h1>
        <a
          href="/admin/projects/new"
          className="text-sm font-medium text-primary hover:underline"
        >
          Novo projeto
        </a>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-12 text-center">
          <p className="text-muted-foreground">Nenhum projeto cadastrado.</p>
          <div className="mt-6">
            <a
              href="/admin/projects/new"
              className="text-sm font-medium text-primary hover:underline"
            >
              Cadastrar primeiro projeto
            </a>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted text-left text-xs font-semibold text-muted-foreground">
                <th className="p-4">Projeto</th>
                <th className="p-4">Categoria</th>
                <th className="p-4">Status</th>
                <th className="p-4">Destaque</th>
                <th className="p-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr
                  key={project.id}
                  className="border-b last:border-0 hover:bg-accent/5"
                >
                  <td className="p-4">
                    <a
                      href={`/admin/projects/${project.id}/edit`}
                      className="font-medium hover:text-primary"
                    >
                      {project.title}
                    </a>
                    <p className="text-xs text-muted-foreground">
                      /projetos/{project.slug}
                    </p>
                  </td>
                  <td className="p-4">{project.category ?? "—"}</td>
                  <td className="p-4">
                    <select
                      value={project.status}
                      onChange={(e) =>
                        toggleProjectStatus(project.id, e.target.value).then(
                          () => load(),
                        )
                      }
                      className="bg-transparent border-none text-sm text-primary outline-none"
                    >
                      <option value="published">Publicado</option>
                      <option value="draft">Rascunho</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        toggleFeatured(project.id, !project.featured).then(() =>
                          load(),
                        )
                      }
                    >
                      {project.featured ? "Destacado" : "Comum"}
                    </Button>
                  </td>
                  <td className="p-4 text-right">
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(project.id)}
                    >
                      Excluir
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
