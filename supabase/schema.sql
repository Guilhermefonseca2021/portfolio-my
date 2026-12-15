-- Esquema do banco de dados — Fonsecae.dev Portfólio
-- Execute no SQL Editor do Supabase Dashboard.
-- O usuário administrador deve ser criado manualmente em Authentication > Users.

-- 1) Tabela de projetos
create table public.projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text unique not null,
  short_description text,
  description text,
  cover_image text,
  gallery jsonb default '[]'::jsonb,
  technologies text[] default '{}'::text[],
  category text,
  demo_url text,
  repository_url text,
  status text default 'draft' check (status in ('published', 'draft')),
  featured boolean default false,
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 2) Tabela de configurações do site (chave-valor)
create table public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 3) Tabela de administradores autorizados
create table public.admin_users (
  id uuid references auth.users not null primary key,
  created_at timestamptz default now()
);

-- 4) Habilitar RLS
alter table public.projects enable row level security;
alter table public.site_settings enable row level security;
alter table public.admin_users enable row level security;

-- 5) Políticas — projects
create policy "Projetos publicados são visíveis publicamente"
  on public.projects for select
  using (status = 'published');

create policy "Administradores gerenciam projetos"
  on public.projects for all
  using (
    auth.uid() is not null and
    exists (select 1 from public.admin_users where id = auth.uid())
  );

-- 6) Políticas — site_settings
create policy "Configurações são visíveis publicamente"
  on public.site_settings for select
  using (true);

create policy "Administradores gerenciam configurações"
  on public.site_settings for all
  using (
    auth.uid() is not null and
    exists (select 1 from public.admin_users where id = auth.uid())
  );

-- 7) Políticas — admin_users
create policy "Usuários autenticados podem ver administradores"
  on public.admin_users for select
  using (auth.uid() is not null);

create policy "Apenas administradores inserem administradores"
  on public.admin_users for insert
  with check (
    auth.uid() is not null and
    exists (select 1 from public.admin_users where id = auth.uid())
  );

-- 8) Bucket de storage para imagens dos projetos
insert into storage.buckets (id, name, public)
values ('projects', 'projects', true)
on conflict (id) do nothing;

-- Políticas de storage
create policy "Imagens de projetos são públicas"
  on storage.objects for select
  using (bucket_id = 'projects');

create policy "Administradores podem enviar imagens"
  on storage.objects for insert
  with check (
    bucket_id = 'projects' and
    auth.uid() is not null and
    exists (select 1 from public.admin_users where id = auth.uid())
  );

create policy "Administradores podem atualizar imagens"
  on storage.objects for update
  using (
    bucket_id = 'projects' and
    auth.uid() is not null and
    exists (select 1 from public.admin_users where id = auth.uid())
  );

create policy "Administradores podem excluir imagens"
  on storage.objects for delete
  using (
    bucket_id = 'projects' and
    auth.uid() is not null and
    exists (select 1 from public.admin_users where id = auth.uid())
  );

-- 9) Índices
create index projects_slug_idx on public.projects (slug);
create index projects_status_idx on public.projects (status);
create index projects_featured_idx on public.projects (featured);

-- 10) Cadastre o primeiro administrador (execute após criar o usuário em Auth > Users):
-- insert into public.admin_users (id) values ('SEU_UUID_DO_AUTH_USERS');
