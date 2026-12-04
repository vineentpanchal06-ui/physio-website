-- MoveCare Physiotherapy — initial lead storage schema
-- Run this in the Supabase SQL Editor after creating your project.
--
-- Security model:
--   * Website enquiries are inserted only by the server using the service role
--     key, which bypasses RLS. No public insert policy exists.
--   * Authenticated admins can read/update/delete leads only if their user id
--     exists in public.admin_users.
--   * Public visitors cannot read or write patient data directly.

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

do $$
begin
  if not exists (
    select 1
    from pg_type
    where typname = 'lead_status'
  ) then
    create type public.lead_status as enum (
      'new',
      'contacted',
      'scheduled',
      'completed',
      'closed',
      'spam'
    );
  end if;
end
$$;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  name text not null,
  phone text not null,
  area text not null,
  service text not null,
  message text,
  consent boolean not null default false,

  status public.lead_status not null default 'new',
  source text not null default 'website',
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  landing_page text,
  referrer text,
  user_agent text,
  ip_hash text,
  notes text,

  constraint leads_name_length check (char_length(name) between 2 and 80),
  constraint leads_message_length check (
    message is null or char_length(message) <= 500
  ),
  constraint leads_phone_format check (phone ~ '^[6-9][0-9]{9}$'),
  constraint leads_consent_true check (consent = true)
);

alter table public.leads enable row level security;

create index if not exists leads_created_at_idx
  on public.leads (created_at desc);

create index if not exists leads_status_idx
  on public.leads (status);

create index if not exists leads_ip_hash_created_at_idx
  on public.leads (ip_hash, created_at desc);

-- Keep updated_at accurate for the admin dashboard.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists leads_set_updated_at on public.leads;
create trigger leads_set_updated_at
  before update on public.leads
  for each row
  execute function public.set_updated_at();

-- Admin allowlist: an authenticated user can read their own row.
drop policy if exists "Admins can read their own admin record"
  on public.admin_users;

create policy "Admins can read their own admin record"
  on public.admin_users
  for select
  to authenticated
  using (user_id = (select auth.uid()));

-- Only allowlisted admins can read leads.
drop policy if exists "Admins can read leads" on public.leads;

create policy "Admins can read leads"
  on public.leads
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users
      where user_id = (select auth.uid())
    )
  );

-- Only allowlisted admins can update lead status and notes.
drop policy if exists "Admins can update leads" on public.leads;

create policy "Admins can update leads"
  on public.leads
  for update
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users
      where user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1
      from public.admin_users
      where user_id = (select auth.uid())
    )
  );

-- Only allowlisted admins can remove obvious spam.
drop policy if exists "Admins can delete leads" on public.leads;

create policy "Admins can delete leads"
  on public.leads
  for delete
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users
      where user_id = (select auth.uid())
    )
  );

grant select, update, delete on public.leads to authenticated;
grant select on public.admin_users to authenticated;

-- After creating your admin user in Supabase Authentication, allowlist them:
--
-- insert into public.admin_users (user_id, email)
-- select id, email
-- from auth.users
-- where email = 'admin@yourdomain.com'
-- on conflict (user_id) do nothing;
