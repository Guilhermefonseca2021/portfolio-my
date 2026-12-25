-- Formulário de contato do portfólio (POST /contato)
-- Rode no SQL Editor do Supabase Dashboard. Idempotente: pode rodar de novo.
-- Insert público (visitante sem login), leitura/gestão só de administrador
-- (public.admin_users, a mesma tabela que já protege projetos/configurações).
-- Nenhum e-mail é disparado: a mensagem fica salva em public.contact_leads.

create table if not exists public.contact_leads (
  id uuid default gen_random_uuid() primary key,
  name text not null check (char_length(trim(name)) between 2 and 120),
  contact text not null check (char_length(trim(contact)) between 5 and 160),
  project_type text not null check (char_length(trim(project_type)) between 2 and 80),
  message text not null check (char_length(trim(message)) between 10 and 4000),
  status text not null default 'new'
    check (status in ('new', 'read', 'replied', 'archived')),
  source text not null default 'portfolio',
  created_at timestamptz not null default now()
);

create index if not exists contact_leads_created_at_idx
  on public.contact_leads (created_at desc);
create index if not exists contact_leads_status_idx
  on public.contact_leads (status);

alter table public.contact_leads enable row level security;

-- Grants: anon/authenticated só inserem; authenticated pode ler/gerir,
-- mas a RLS abaixo restringe isso a quem está em public.admin_users.
grant insert on public.contact_leads to anon, authenticated;
grant select, update, delete on public.contact_leads to authenticated;

drop policy if exists "Visitantes podem enviar mensagem de contato"
  on public.contact_leads;
create policy "Visitantes podem enviar mensagem de contato"
  on public.contact_leads for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Administradores leem mensagens de contato"
  on public.contact_leads;
create policy "Administradores leem mensagens de contato"
  on public.contact_leads for select
  to authenticated
  using (
    auth.uid() is not null and
    exists (select 1 from public.admin_users where id = auth.uid())
  );

drop policy if exists "Administradores gerenciam mensagens de contato"
  on public.contact_leads;
create policy "Administradores gerenciam mensagens de contato"
  on public.contact_leads for update
  to authenticated
  using (
    auth.uid() is not null and
    exists (select 1 from public.admin_users where id = auth.uid())
  )
  with check (
    auth.uid() is not null and
    exists (select 1 from public.admin_users where id = auth.uid())
  );

drop policy if exists "Administradores excluem mensagens de contato"
  on public.contact_leads;
create policy "Administradores excluem mensagens de contato"
  on public.contact_leads for delete
  to authenticated
  using (
    auth.uid() is not null and
    exists (select 1 from public.admin_users where id = auth.uid())
  );
