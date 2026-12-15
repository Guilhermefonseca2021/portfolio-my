import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database";

export async function getProjects({
  admin = false,
  slug,
}: { admin?: boolean; slug?: string } = {}) {
  const supabase = await createServerSupabaseClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let query: any = supabase.from("projects").select("*");

  if (slug) {
    query = query.eq("slug", slug).single();
  } else if (!admin) {
    query = query.eq("status", "published");
  }

  query = query.order("featured", { ascending: false }).order("published_at", {
    ascending: false,
  });

  const { data, error } = await query;

  if (error) {
    console.error("supabase getProjects error:", error);
    return { projects: null, error };
  }

  return {
    projects: (data as Database["public"]["Tables"]["projects"]["Row"][]) ?? [],
    error: null,
  };
}

export async function getProjectBySlug(slug: string) {
  return getProjects({ slug });
}

export async function getProjectById(id: string) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    return { project: null, error };
  }

  return {
    project: data as Database["public"]["Tables"]["projects"]["Row"],
    error: null,
  };
}

export async function getSiteSettings() {
  const supabase = await createServerSupabaseClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sb = supabase as any;
  const { data, error } = await sb.from("site_settings").select("key, value");

  if (error) {
    console.error("supabase getSiteSettings error:", error);
    return { settings: null, error };
  }

  const settings: Record<string, unknown> = {};
  for (const row of data ?? []) {
    settings[row.key] = row.value;
  }

  return { settings, error: null };
}

export type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];
