create table if not exists public.admin_users (
  email text primary key,
  name text not null,
  role text not null check (role in ('owner', 'admin')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "Admins can view their own allowlist row" on public.admin_users;
create policy "Admins can view their own allowlist row"
on public.admin_users
for select
to authenticated
using (
  lower(email) = lower(coalesce(auth.jwt()->>'email', ''))
);

create or replace function public.is_owner()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where lower(email) = lower(coalesce(auth.jwt()->>'email', ''))
      and role = 'owner'
      and active = true
  );
$$;

revoke all on function public.is_owner() from public;
grant execute on function public.is_owner() to authenticated;

drop policy if exists "Owners can manage admin users" on public.admin_users;
create policy "Owners can manage admin users"
on public.admin_users
for all
to authenticated
using (public.is_owner())
with check (public.is_owner());

insert into public.admin_users (email, name, role, active)
values ('moinkj33@gmail.com', 'Agency Owner', 'owner', true)
on conflict (email) do update
set role = 'owner', active = true;
