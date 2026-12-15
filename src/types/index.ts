export type Project = {
  id: string;
  title: string;
  slug: string;
  short_description: string | null;
  description: string | null;
  cover_image: string | null;
  gallery: string[] | null;
  technologies: string[] | null;
  category: string | null;
  demo_url: string | null;
  repository_url: string | null;
  status: string;
  featured: boolean;
  published_at: string | null;
  created_at: string | null;
  updated_at: string | null;
};

export type ProjectCategory = string;
export type ProjectStatus = "published" | "draft";

export type SiteSetting = {
  key: string;
  value: unknown;
};

export type AdminUser = {
  id: string;
  created_at: string | null;
};
