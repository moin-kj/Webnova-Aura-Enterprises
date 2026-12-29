create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  icon text not null default 'globe',
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  image_url text,
  demo_label text not null default 'Demo Concept — Not a Client Project',
  active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.services enable row level security;
alter table public.portfolio enable row level security;

drop policy if exists "Anyone can read active services" on public.services;
create policy "Anyone can read active services"
on public.services
for select
to anon, authenticated
using (active = true);

drop policy if exists "Admins can manage services" on public.services;
create policy "Admins can manage services"
on public.services
for all
to authenticated
using (
  exists (
    select 1
    from public.admin_users
    where lower(email) = lower(coalesce(auth.jwt()->>'email', ''))
      and active = true
  )
)
with check (
  exists (
    select 1
    from public.admin_users
    where lower(email) = lower(coalesce(auth.jwt()->>'email', ''))
      and active = true
  )
);

drop policy if exists "Anyone can read active portfolio" on public.portfolio;
create policy "Anyone can read active portfolio"
on public.portfolio
for select
to anon, authenticated
using (active = true);

drop policy if exists "Admins can manage portfolio" on public.portfolio;
create policy "Admins can manage portfolio"
on public.portfolio
for all
to authenticated
using (
  exists (
    select 1
    from public.admin_users
    where lower(email) = lower(coalesce(auth.jwt()->>'email', ''))
      and active = true
  )
)
with check (
  exists (
    select 1
    from public.admin_users
    where lower(email) = lower(coalesce(auth.jwt()->>'email', ''))
      and active = true
  )
);

insert into public.services (title, description, icon, sort_order)
values
  ('Business websites', 'Page plan, responsive design, core pages, contact form and basic SEO setup.', 'globe', 1),
  ('E-commerce setup', 'We help you set up and optimize your online store for maximum sales and customer satisfaction.', 'cart', 2),
  ('Redesign and maintenance', 'Refresh layouts, update website content, fix issues and provide regular backups and reliable maintenance.', 'tool', 3)
on conflict do nothing;

insert into public.portfolio (title, description, image_url, demo_label, sort_order)
values
  ('Fictional Marketing Agency', 'A fictional marketing agency concept with a clear and responsive customer experience.', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85', 'Demo Concept — Not a Client Project', 1),
  ('Concept Mobile App', 'A fictional mobile application concept designed for a smooth and accessible user journey.', 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=85', 'Demo Concept — Not a Client Project', 2),
  ('Demo E-commerce Store', 'A fictional storefront concept focused on clear product discovery and conversion.', 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=85', 'Demo Concept — Not a Client Project', 3)
on conflict do nothing;
