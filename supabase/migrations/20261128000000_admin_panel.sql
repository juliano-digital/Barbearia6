create extension if not exists pgcrypto;

create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  role text not null default '',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.admin_profiles
    where id = auth.uid() and active = true
  );
$$;

create table if not exists public.app_settings (id text primary key, value jsonb not null default '{}', updated_at timestamptz not null default now());
create table if not exists public.categories (id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique, active boolean not null default true, created_at timestamptz not null default now());
create table if not exists public.services (id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique, summary text not null default '', description text not null default '', price numeric(12,2), duration_minutes integer, active boolean not null default true, image_url text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.professionals (id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique, role text not null default '', bio text not null default '', active boolean not null default true, image_url text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.products (id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique, summary text not null default '', description text not null default '', price numeric(12,2) not null default 0, category_id uuid references public.categories(id) on delete set null, active boolean not null default true, image_url text, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.stock_items (id uuid primary key default gen_random_uuid(), product_id uuid references public.products(id) on delete cascade, quantity integer not null default 0, minimum_quantity integer not null default 0, location text not null default '', updated_at timestamptz not null default now());
create table if not exists public.appointments (id uuid primary key default gen_random_uuid(), customer_name text not null, customer_phone text not null, service_id uuid references public.services(id) on delete set null, professional_id uuid references public.professionals(id) on delete set null, starts_at timestamptz not null, status text not null default 'pending', notes text not null default '', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.orders (id uuid primary key default gen_random_uuid(), customer_name text not null, customer_phone text not null, status text not null default 'pending', total numeric(12,2) not null default 0, notes text not null default '', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.order_items (id uuid primary key default gen_random_uuid(), order_id uuid references public.orders(id) on delete cascade, product_id uuid references public.products(id) on delete set null, quantity integer not null default 1, unit_price numeric(12,2) not null default 0);
create table if not exists public.pages (id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique, meta_description text not null default '', body text not null default '', published boolean not null default false, updated_at timestamptz not null default now());
create table if not exists public.content_blocks (id uuid primary key default gen_random_uuid(), area text not null, key text not null, label text not null, content text not null default '', content_type text not null default 'text', updated_at timestamptz not null default now(), unique(area, key));
create table if not exists public.images (id uuid primary key default gen_random_uuid(), title text not null, storage_path text not null, public_url text not null, area text not null default '', alt_text text not null default '', active boolean not null default true, created_at timestamptz not null default now());
create table if not exists public.institutional_info (id text primary key, name text not null default '', tagline text not null default '', description text not null default '', address text not null default '', phone text not null default '', phone_digits text not null default '', opening_hours text not null default '', email text not null default '', instagram text not null default '', updated_at timestamptz not null default now());

alter table public.admin_profiles enable row level security;
alter table public.app_settings enable row level security;
alter table public.categories enable row level security;
alter table public.services enable row level security;
alter table public.professionals enable row level security;
alter table public.products enable row level security;
alter table public.stock_items enable row level security;
alter table public.appointments enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.pages enable row level security;
alter table public.content_blocks enable row level security;
alter table public.images enable row level security;
alter table public.institutional_info enable row level security;

create policy "admin_profiles_read" on public.admin_profiles for select using (id=auth.uid() or public.is_admin());
create policy "admin_profiles_update" on public.admin_profiles for update using (public.is_admin()) with check (public.is_admin());
create policy "admin_profiles_insert" on public.admin_profiles for insert with check (public.is_admin());

do $$
declare t text;
begin
  foreach t in array array['app_settings','categories','services','professionals','products','stock_items','appointments','orders','order_items','pages','content_blocks','images','institutional_info'] loop
    execute format('create policy "%1$s_admin_all" on public.%1$s for all using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
  execute 'create policy "services_public_read" on public.services for select using (active=true)';
  execute 'create policy "professionals_public_read" on public.professionals for select using (active=true)';
  execute 'create policy "categories_public_read" on public.categories for select using (active=true)';
  execute 'create policy "products_public_read" on public.products for select using (active=true)';
  execute 'create policy "pages_public_read" on public.pages for select using (published=true)';
  execute 'create policy "content_public_read" on public.content_blocks for select using (true)';
  execute 'create policy "images_public_read" on public.images for select using (active=true)';
  execute 'create policy "institutional_public_read" on public.institutional_info for select using (true)';
end $$;
