export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json }
  | Json[];

export type Database = {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string;
          title: string;
          slug: string;
          short_description: string | null;
          description: string | null;
          cover_image: string | null;
          gallery: Json | null;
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
        Insert: {
          id?: string;
          title: string;
          slug: string;
          short_description?: string | null;
          description?: string | null;
          cover_image?: string | null;
          gallery?: Json | null;
          technologies?: string[] | null;
          category?: string | null;
          demo_url?: string | null;
          repository_url?: string | null;
          status?: string;
          featured?: boolean;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          short_description?: string | null;
          description?: string | null;
          cover_image?: string | null;
          gallery?: Json | null;
          technologies?: string[] | null;
          category?: string | null;
          demo_url?: string | null;
          repository_url?: string | null;
          status?: string;
          featured?: boolean;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      site_settings: {
        Row: {
          key: string;
          value: Json;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          key: string;
          value: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          key?: string;
          value?: Json;
          created_at?: string;
          updated_at?: string;
        };
      };
      admin_users: {
        Row: {
          id: string;
          created_at: string | null;
        };
        Insert: {
          id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          created_at?: string;
        };
      };
      contact_leads: {
        Row: {
          id: string;
          name: string;
          contact: string;
          project_type: string;
          message: string;
          status: string;
          source: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          contact: string;
          project_type: string;
          message: string;
          status?: string;
          source?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          contact?: string;
          project_type?: string;
          message?: string;
          status?: string;
          source?: string;
          created_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

export type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];
