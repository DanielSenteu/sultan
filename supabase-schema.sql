-- ============================================================
-- Sultan Autohub — Full Database Schema
-- Run in Supabase Dashboard → SQL Editor
-- Safe to re-run: uses IF NOT EXISTS / OR REPLACE throughout
-- ============================================================

create extension if not exists "uuid-ossp";

-- ============================================================
-- UTILITY: updated_at trigger function (shared by all tables)
-- ============================================================

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;


-- ============================================================
-- TABLE: cars
-- ============================================================

create table if not exists public.cars (
  id                  uuid primary key default uuid_generate_v4(),
  title               text not null,
  make                text not null,
  model               text not null,
  year                integer not null,
  price               integer not null,                         -- KES, no decimals
  mileage             integer,                                  -- km
  condition           text check (condition in ('Excellent','Good','Fair')),
  transmission        text check (transmission in ('Automatic','Manual')),
  fuel_type           text check (fuel_type in ('Petrol','Diesel','Hybrid','Electric')),
  engine_size         text,                                     -- e.g. "2000cc"
  color               text,
  seats               integer,
  drive_type          text check (drive_type in ('2WD','4WD','AWD')),
  body_type           text check (body_type in ('SUV','Sedan','Hatchback','Pick-up','Van','Coupe','Wagon')),
  registration        text check (registration in ('Local','Foreign Used','New')),
  financing_available boolean not null default true,
  description         text,
  status              text not null default 'draft' check (status in ('draft','published','sold')),
  featured            boolean not null default false,
  images              text[] not null default '{}',             -- Supabase Storage public URLs
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

-- updated_at trigger
drop trigger if exists cars_updated_at on public.cars;
create trigger cars_updated_at
  before update on public.cars
  for each row execute function set_updated_at();

-- RLS
alter table public.cars enable row level security;

drop policy if exists "Public can view published cars" on public.cars;
create policy "Public can view published cars"
  on public.cars for select
  using (status = 'published');


-- ============================================================
-- TABLE: contact_submissions
-- Stores every message submitted via the contact form.
-- Public can insert; only service role (admin) can read.
-- ============================================================

create table if not exists public.contact_submissions (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  email       text,
  phone       text,
  subject     text,
  message     text not null,
  car_id      uuid references public.cars(id) on delete set null, -- optional: enquiry about a specific car
  status      text not null default 'new'
              check (status in ('new','read','replied','archived')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

drop trigger if exists contact_submissions_updated_at on public.contact_submissions;
create trigger contact_submissions_updated_at
  before update on public.contact_submissions
  for each row execute function set_updated_at();

alter table public.contact_submissions enable row level security;

-- Anyone can submit a message
drop policy if exists "Public can submit contact form" on public.contact_submissions;
create policy "Public can submit contact form"
  on public.contact_submissions for insert
  with check (true);

-- No public reads — admin reads via service role key (bypasses RLS)


-- ============================================================
-- TABLE: financing_applications
-- Stores financing enquiries submitted through the site.
-- Public can insert; only service role (admin) can read.
-- ============================================================

create table if not exists public.financing_applications (
  id                  uuid primary key default uuid_generate_v4(),
  name                text not null,
  email               text,
  phone               text not null,
  car_id              uuid references public.cars(id) on delete set null, -- optional: applying for a specific car
  employment_status   text check (employment_status in (
                        'Employed','Self-Employed','Business Owner','Other'
                      )),
  monthly_income      integer,                                  -- KES
  down_payment        integer,                                  -- KES
  message             text,
  status              text not null default 'new'
                      check (status in ('new','in-review','approved','declined','archived')),
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

drop trigger if exists financing_applications_updated_at on public.financing_applications;
create trigger financing_applications_updated_at
  before update on public.financing_applications
  for each row execute function set_updated_at();

alter table public.financing_applications enable row level security;

-- Anyone can submit a financing application
drop policy if exists "Public can submit financing application" on public.financing_applications;
create policy "Public can submit financing application"
  on public.financing_applications for insert
  with check (true);

-- No public reads — admin reads via service role key (bypasses RLS)


-- ============================================================
-- STORAGE: cars image bucket
-- Run AFTER creating the "cars" bucket in Storage UI
-- and setting it to Public.
-- ============================================================

-- Allow anyone to view images in the cars bucket
insert into storage.buckets (id, name, public)
values ('cars', 'cars', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view car images" on storage.objects;
create policy "Public can view car images"
  on storage.objects for select
  using (bucket_id = 'cars');

-- Only service role can upload/delete (handled server-side via admin client)


-- ============================================================
-- INDEXES (query performance)
-- ============================================================

create index if not exists cars_status_idx        on public.cars(status);
create index if not exists cars_make_idx          on public.cars(make);
create index if not exists cars_body_type_idx     on public.cars(body_type);
create index if not exists cars_price_idx         on public.cars(price);
create index if not exists cars_created_at_idx    on public.cars(created_at desc);
create index if not exists cars_featured_idx      on public.cars(featured) where featured = true;

create index if not exists contact_status_idx     on public.contact_submissions(status);
create index if not exists contact_created_at_idx on public.contact_submissions(created_at desc);

create index if not exists financing_status_idx     on public.financing_applications(status);
create index if not exists financing_created_at_idx on public.financing_applications(created_at desc);
create index if not exists financing_car_id_idx     on public.financing_applications(car_id);
