-- Sultan Autohub — Cars Schema
-- Run this in Supabase Dashboard → SQL Editor

create extension if not exists "uuid-ossp";

create table public.cars (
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
  created_at          timestamptz not null default now()
);

-- Only published cars visible to anon/public
alter table public.cars enable row level security;

create policy "Public can view published cars"
  on public.cars for select
  using (status = 'published');

-- Storage bucket policy — run AFTER creating the "cars" bucket in Storage UI
-- (bucket should be set to Public in the UI)
