-- el Corte Canciani — esquema inicial
-- Catálogo (categorías, cortes, tags de cocción), direcciones, locales de
-- retiro, franjas de entrega, pedidos e ítems de pedido.

create extension if not exists pgcrypto;

-- ── Enums ────────────────────────────────────────────────────────────────

create type public.fulfillment_type as enum ('delivery', 'pickup');
create type public.payment_method as enum ('card_on_delivery', 'online_transfer');
create type public.order_status as enum (
  'received',          -- Pedido recibido
  'preparing',         -- Preparamos tu corte
  'out_for_delivery',  -- Sale a tu domicilio
  'ready_for_pickup',  -- Listo para retirar en local
  'completed',
  'cancelled'
);

-- ── Perfiles (extiende auth.users) ──────────────────────────────────────

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Direcciones del cliente ──────────────────────────────────────────────

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  label text,
  street text not null,
  city text not null,
  province text not null,
  lat double precision,
  lng double precision,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

create index addresses_user_id_idx on public.addresses (user_id);

-- ── Locales (retiro en local) ────────────────────────────────────────────

create table public.store_locations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  street text not null,
  city text not null,
  province text not null,
  lat double precision,
  lng double precision,
  opening_hours text,
  is_active boolean not null default true
);

-- ── Catálogo ──────────────────────────────────────────────────────────────

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  sort_order int not null default 0,
  is_active boolean not null default true
);

create table public.cut_tags (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories (id),
  slug text not null unique,
  name text not null,
  short_description text,
  description text,
  price_per_kg numeric(10, 2) not null check (price_per_kg > 0),
  min_weight_kg numeric(5, 2) not null default 0.5,
  max_weight_kg numeric(5, 2) not null default 5,
  step_weight_kg numeric(5, 2) not null default 0.1,
  is_traceable boolean not null default true,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index products_category_id_idx on public.products (category_id);

create table public.product_cut_tags (
  product_id uuid not null references public.products (id) on delete cascade,
  cut_tag_id uuid not null references public.cut_tags (id) on delete cascade,
  primary key (product_id, cut_tag_id)
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  url text not null,
  sort_order int not null default 0
);

create index product_images_product_id_idx on public.product_images (product_id);

-- ── Franjas de entrega ────────────────────────────────────────────────────

create table public.delivery_slots (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  start_time time not null,
  end_time time not null,
  fulfillment_type public.fulfillment_type not null default 'delivery',
  is_active boolean not null default true
);

-- ── Pedidos ───────────────────────────────────────────────────────────────

create sequence public.order_number_seq start 1;

create function public.generate_order_number()
returns trigger
language plpgsql
as $$
begin
  if new.order_number is null then
    new.order_number := 'EC-' || lpad(nextval('public.order_number_seq')::text, 4, '0');
  end if;
  return new;
end;
$$;

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique,
  user_id uuid not null references public.profiles (id),
  fulfillment_type public.fulfillment_type not null,
  address_id uuid references public.addresses (id),
  store_location_id uuid references public.store_locations (id),
  delivery_slot_id uuid references public.delivery_slots (id),
  delivery_date date not null default current_date,
  payment_method public.payment_method not null,
  status public.order_status not null default 'received',
  estimated_total numeric(10, 2) not null,
  final_total numeric(10, 2),
  qr_code text,
  created_at timestamptz not null default now(),
  confirmed_at timestamptz,
  constraint orders_fulfillment_target_chk check (
    (fulfillment_type = 'delivery' and address_id is not null and store_location_id is null)
    or
    (fulfillment_type = 'pickup' and store_location_id is not null and address_id is null)
  )
);

create trigger orders_set_order_number
  before insert on public.orders
  for each row execute function public.generate_order_number();

create index orders_user_id_idx on public.orders (user_id);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id uuid not null references public.products (id),
  estimated_weight_kg numeric(5, 2) not null check (estimated_weight_kg > 0),
  unit_price_per_kg numeric(10, 2) not null,
  estimated_subtotal numeric(10, 2) not null,
  final_weight_kg numeric(5, 2),
  final_subtotal numeric(10, 2)
);

create index order_items_order_id_idx on public.order_items (order_id);

-- ── Row Level Security ────────────────────────────────────────────────────

alter table public.profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.store_locations enable row level security;
alter table public.categories enable row level security;
alter table public.cut_tags enable row level security;
alter table public.products enable row level security;
alter table public.product_cut_tags enable row level security;
alter table public.product_images enable row level security;
alter table public.delivery_slots enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Catálogo: lectura pública, escritura solo con la service role (panel admin).
create policy "catalog read" on public.store_locations for select using (true);
create policy "catalog read" on public.categories for select using (true);
create policy "catalog read" on public.cut_tags for select using (true);
create policy "catalog read" on public.products for select using (is_active);
create policy "catalog read" on public.product_cut_tags for select using (true);
create policy "catalog read" on public.product_images for select using (true);
create policy "catalog read" on public.delivery_slots for select using (is_active);

-- Perfiles: cada usuario ve/edita el propio.
create policy "profiles self select" on public.profiles for select using (auth.uid() = id);
create policy "profiles self update" on public.profiles for update using (auth.uid() = id);

-- Direcciones: CRUD solo sobre las propias.
create policy "addresses self select" on public.addresses for select using (auth.uid() = user_id);
create policy "addresses self insert" on public.addresses for insert with check (auth.uid() = user_id);
create policy "addresses self update" on public.addresses for update using (auth.uid() = user_id);
create policy "addresses self delete" on public.addresses for delete using (auth.uid() = user_id);

-- Pedidos: el cliente crea y lee los propios; los cambios de estado los hace
-- el panel admin con la service role (bypassa RLS).
create policy "orders self select" on public.orders for select using (auth.uid() = user_id);
create policy "orders self insert" on public.orders for insert with check (auth.uid() = user_id);

create policy "order items self select" on public.order_items for select using (
  exists (select 1 from public.orders o where o.id = order_items.order_id and o.user_id = auth.uid())
);
create policy "order items self insert" on public.order_items for insert with check (
  exists (select 1 from public.orders o where o.id = order_items.order_id and o.user_id = auth.uid())
);
