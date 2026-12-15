"use server";

import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "@/types/database";
import { projectFormSchema, type ProjectFormValues } from "@/lib/validations";
import { revalidatePath } from "next/cache";

type SupabaseClient = Awaited<ReturnType<typeof createServerClient>>;

async function createActionSupabaseClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        async get(name: string) {
          return (await cookieStore).get(name)?.value;
        },
        async set(name: string, value: string, options: CookieOptions) {
          try {
            (await cookieStore).set({ name, value, ...options });
          } catch {
            // Ignored in Server Actions context.
          }
        },
        async remove(name: string, options: CookieOptions) {
          try {
            (await cookieStore).set({ name, value: "", ...options });
          } catch {
            // Ignored in Server Actions context.
          }
        },
      },
    }
  );
}

const BUCKET = "projects";

function storageUrl(path: string) {
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`;
}

async function requireAdmin(supabase: SupabaseClient) {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.user) {
    return { error: "Não autenticado." as const };
  }
  const { data: admin } = await supabase
    .from("admin_users")
    .select("id")
    .eq("id", session.user.id)
    .single();
  if (!admin) {
    return { error: "Acesso não autorizado." as const };
  }
  return { user: session.user };
}

export async function getAdminProjects() {
  const supabase = await createActionSupabaseClient();
  const auth = await requireAdmin(supabase);
  if ("error" in auth) {
    return { projects: null, error: auth.error };
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return { projects: null, error: error.message };
  }

  return {
    projects: (data as Database["public"]["Tables"]["projects"]["Row"][]) ?? [],
    error: null,
  };
}

export async function createProject(
  values: ProjectFormValues,
  coverFile: File | null,
  galleryFiles: File[],
) {
  const supabase = await createActionSupabaseClient();
  const auth = await requireAdmin(supabase);
  if ("error" in auth) {
    return { error: auth.error };
  }

  const parsed = projectFormSchema.safeParse(values);
  if (!parsed.success) {
    return { error: "Dados inválidos." };
  }
  const payload = parsed.data;

  const technologies = payload.technologies
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const gallery: string[] = [];

  // Upload da capa primeiro para ter o projectId? O Storage path pode usar um id temporário.
  // Criamos o projeto primeiro com placeholders, depois fazemos upload e atualizamos.
  const { data: project, error: insertError } = await supabase
    .from("projects")
    .insert({
      title: payload.title,
      slug: payload.slug,
      short_description: payload.short_description || null,
      description: payload.description,
      category: payload.category,
      technologies,
      demo_url: payload.demo_url || null,
      repository_url: payload.repository_url || null,
      status: payload.status,
      featured: payload.featured,
      published_at: payload.status === "published" ? new Date().toISOString() : null,
    })
    .select()
    .single();

  if (insertError || !project) {
    return { error: insertError?.message || "Erro ao criar projeto." };
  }

  const projectId = project.id as string;

  try {
    if (coverFile) {
      const coverPath = `projects/${projectId}/cover/${Date.now()}-${coverFile.name}`;
      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(coverPath, coverFile, {
          cacheControl: "3600",
          upsert: false,
        });
      if (uploadError) throw uploadError;
      gallery.push(coverPath);
    }

    for (const file of galleryFiles) {
      const path = `projects/${projectId}/gallery/${Date.now()}-${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(path, file, {
          cacheControl: "3600",
          upsert: false,
        });
      if (uploadError) throw uploadError;
      gallery.push(path);
    }

    const coverImage = gallery.length > 0 ? storageUrl(gallery[0]) : null;

    const { error: updateError } = await supabase
      .from("projects")
      .update({ cover_image: coverImage, gallery })
      .eq("id", projectId);

    if (updateError) throw updateError;
  } catch (err: unknown) {
    await supabase.from("projects").delete().eq("id", projectId);
    return { error: err instanceof Error ? err.message : "Erro ao enviar imagens." };
  }

  revalidatePath("/admin/projects");
  revalidatePath("/projetos");
  revalidatePath("/");
  return { success: true, projectId };
}

export async function updateProject(
  id: string,
  values: ProjectFormValues,
  coverFile: File | null,
  galleryFiles: File[],
  removeGallery: string[],
) {
  const supabase = await createActionSupabaseClient();
  const auth = await requireAdmin(supabase);
  if ("error" in auth) {
    return { error: auth.error };
  }

  const parsed = projectFormSchema.safeParse(values);
  if (!parsed.success) {
    return { error: "Dados inválidos." };
  }
  const payload = parsed.data;

  const technologies = payload.technologies
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const { data: current } = await supabase
    .from("projects")
    .select("cover_image, gallery, published_at")
    .eq("id", id)
    .single();

  let gallery = ((current?.gallery as string[]) ?? []).filter(
    (path) => !removeGallery.includes(path),
  );

  // Remove arquivos excluídos do storage
  for (const path of removeGallery) {
    await supabase.storage.from(BUCKET).remove([path]);
  }

  if (coverFile) {
    const oldCover = current?.cover_image;
    if (oldCover) {
      const oldPath = oldCover.replace(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/`,
        "",
      );
      await supabase.storage.from(BUCKET).remove([oldPath]);
      gallery = gallery.filter((p) => p !== oldPath);
    }
    const coverPath = `projects/${id}/cover/${Date.now()}-${coverFile.name}`;
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(coverPath, coverFile, { cacheControl: "3600", upsert: false });
    if (uploadError) return { error: uploadError.message };
    gallery.unshift(coverPath);
  }

  for (const file of galleryFiles) {
    const path = `projects/${id}/gallery/${Date.now()}-${file.name}`;
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, file, { cacheControl: "3600", upsert: false });
    if (uploadError) return { error: uploadError.message };
    gallery.push(path);
  }

  const { error } = await supabase
    .from("projects")
    .update({
      title: payload.title,
      slug: payload.slug,
      short_description: payload.short_description || null,
      description: payload.description,
      category: payload.category,
      technologies,
      demo_url: payload.demo_url || null,
      repository_url: payload.repository_url || null,
      status: payload.status,
      featured: payload.featured,
      published_at:
        payload.status === "published" && !current?.published_at
          ? new Date().toISOString()
          : current?.published_at ?? null,
      cover_image: gallery.length > 0 ? storageUrl(gallery[0]) : null,
      gallery,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/admin/projects");
  revalidatePath("/projetos");
  revalidatePath("/");
  revalidatePath(`/projetos/${values.slug}`);
  return { success: true };
}

export async function deleteProject(id: string) {
  const supabase = await createActionSupabaseClient();
  const auth = await requireAdmin(supabase);
  if ("error" in auth) {
    return { error: auth.error };
  }

  const { data: current } = await supabase
    .from("projects")
    .select("cover_image, gallery")
    .eq("id", id)
    .single();

  const paths = ((current?.gallery as string[]) ?? []).filter(Boolean);
  if (paths.length > 0) {
    await supabase.storage.from(BUCKET).remove(paths);
  }

  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/admin/projects");
  revalidatePath("/projetos");
  revalidatePath("/");
  return { success: true };
}

export async function toggleProjectStatus(id: string, status: string) {
  const supabase = await createActionSupabaseClient();
  const auth = await requireAdmin(supabase);
  if ("error" in auth) {
    return { error: auth.error };
  }

  const { error } = await supabase
    .from("projects")
    .update({
      status,
      published_at:
        status === "published" ? new Date().toISOString() : null,
    })
    .eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/admin/projects");
  revalidatePath("/projetos");
  revalidatePath("/");
  return { success: true };
}

export async function toggleFeatured(id: string, featured: boolean) {
  const supabase = await createActionSupabaseClient();
  const auth = await requireAdmin(supabase);
  if ("error" in auth) {
    return { error: auth.error };
  }

  const { error } = await supabase
    .from("projects")
    .update({ featured })
    .eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/admin/projects");
  revalidatePath("/projetos");
  revalidatePath("/");
  return { success: true };
}

export async function deleteProjectImage(projectId: string, storagePath: string) {
  const supabase = await createActionSupabaseClient();
  const auth = await requireAdmin(supabase);
  if ("error" in auth) {
    return { error: auth.error };
  }

  const { data: current } = await supabase
    .from("projects")
    .select("gallery, cover_image")
    .eq("id", projectId)
    .single();

  const gallery = ((current?.gallery as string[]) ?? []).filter(
    (p) => p !== storagePath,
  );

  await supabase.storage.from(BUCKET).remove([storagePath]);

  const { error } = await supabase
    .from("projects")
    .update({
      gallery,
      cover_image:
        current?.cover_image &&
        storageUrl(storagePath) === current?.cover_image
          ? gallery.length > 0
            ? storageUrl(gallery[0])
            : null
          : current?.cover_image,
      updated_at: new Date().toISOString(),
    })
    .eq("id", projectId);

  if (error) return { error: error.message };

  revalidatePath(`/admin/projects/${projectId}/edit`);
  return { success: true };
}

export async function updateSiteSettings(values: Record<string, unknown>) {
  const supabase = await createActionSupabaseClient();
  const auth = await requireAdmin(supabase);
  if ("error" in auth) {
    return { error: auth.error };
  }

  const now = new Date().toISOString();
  for (const [key, value] of Object.entries(values)) {
    await supabase
      .from("site_settings")
      .upsert({ key, value, updated_at: now }, { onConflict: "key" });
  }

  revalidatePath("/admin/settings");
  revalidatePath("/");
  return { success: true };
}
