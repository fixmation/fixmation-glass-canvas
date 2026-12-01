create table if not exists public.catalog_items (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('software', 'book')),
  title text not null,
  slug text not null unique,
  description text not null default '',
  category text not null default '',
  route_path text,
  icon_key text not null default 'globe',
  cover_image_url text,
  price_amount numeric(12, 2),
  price_currency text not null default 'LKR' check (price_currency ~ '^[A-Z]{3}$'),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  sort_order integer not null default 0,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint catalog_book_price_check check (kind <> 'book' or price_amount is null or price_amount >= 0)
);

create index if not exists catalog_items_kind_status_order_idx
  on public.catalog_items (kind, status, sort_order, created_at desc);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  alt_text text not null default '',
  category text not null default 'gallery'
    check (category in ('gallery', 'company-logo', 'background', 'software', 'book', 'other')),
  file_name text not null,
  storage_path text not null unique,
  public_url text not null,
  content_type text not null,
  size_bytes bigint not null check (size_bytes >= 0),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists media_assets_category_created_idx
  on public.media_assets (category, created_at desc);

create table if not exists public.payment_records (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  customer_name text not null,
  customer_email text not null default '',
  description text not null default '',
  amount numeric(12, 2) not null check (amount >= 0),
  amount_paid numeric(12, 2) not null default 0 check (amount_paid >= 0 and amount_paid <= amount),
  currency text not null default 'LKR' check (currency ~ '^[A-Z]{3}$'),
  status text not null default 'pending'
    check (status in ('pending', 'partially_paid', 'paid', 'overdue', 'refunded', 'cancelled')),
  due_date date,
  notes text not null default '',
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists payment_records_status_due_idx
  on public.payment_records (status, due_date);

alter table public.catalog_items enable row level security;
alter table public.media_assets enable row level security;
alter table public.payment_records enable row level security;

grant select on public.catalog_items to anon, authenticated;
grant all on public.catalog_items to authenticated;
grant all on public.media_assets to authenticated;
grant all on public.payment_records to authenticated;

drop policy if exists "Published catalog is publicly readable" on public.catalog_items;
create policy "Published catalog is publicly readable"
  on public.catalog_items for select
  using (status = 'published');

drop policy if exists "Admins manage catalog items" on public.catalog_items;
create policy "Admins manage catalog items"
  on public.catalog_items for all
  to authenticated
  using (
    exists (
      select 1 from public.user_roles
      where user_roles.user_id = (select auth.uid())
        and user_roles.role::text = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.user_roles
      where user_roles.user_id = (select auth.uid())
        and user_roles.role::text = 'admin'
    )
  );

drop policy if exists "Admins manage media assets" on public.media_assets;
create policy "Admins manage media assets"
  on public.media_assets for all
  to authenticated
  using (
    exists (
      select 1 from public.user_roles
      where user_roles.user_id = (select auth.uid())
        and user_roles.role::text = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.user_roles
      where user_roles.user_id = (select auth.uid())
        and user_roles.role::text = 'admin'
    )
  );

drop policy if exists "Admins manage payment records" on public.payment_records;
create policy "Admins manage payment records"
  on public.payment_records for all
  to authenticated
  using (
    exists (
      select 1 from public.user_roles
      where user_roles.user_id = (select auth.uid())
        and user_roles.role::text = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.user_roles
      where user_roles.user_id = (select auth.uid())
        and user_roles.role::text = 'admin'
    )
  );

insert into public.catalog_items
  (kind, title, slug, description, category, route_path, icon_key, status, sort_order)
values
  ('software', 'Web Applications', 'web-applications',
   'Purpose-built web platforms that help teams serve customers and run operations.',
   'Software', '/web-applications', 'globe', 'published', 10),
  ('software', 'Mobile Apps', 'mobile-apps',
   'Thoughtful iOS and Android experiences designed around real user needs.',
   'Software', '/mobile-apps', 'smartphone', 'published', 20),
  ('software', 'Enterprise Software', 'enterprise-software',
   'Integrated business systems shaped around your workflows and goals.',
   'Software', '/enterprise-software', 'building', 'published', 30)
on conflict (slug) do nothing;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'site-assets',
  'site-assets',
  true,
  15728640,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml', 'application/pdf']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Site assets are publicly readable" on storage.objects;
create policy "Site assets are publicly readable"
  on storage.objects for select
  using (bucket_id = 'site-assets');

drop policy if exists "Admins upload site assets" on storage.objects;
create policy "Admins upload site assets"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'site-assets'
    and exists (
      select 1 from public.user_roles
      where user_roles.user_id = (select auth.uid())
        and user_roles.role::text = 'admin'
    )
  );

drop policy if exists "Admins update site assets" on storage.objects;
create policy "Admins update site assets"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'site-assets'
    and exists (
      select 1 from public.user_roles
      where user_roles.user_id = (select auth.uid())
        and user_roles.role::text = 'admin'
    )
  )
  with check (
    bucket_id = 'site-assets'
    and exists (
      select 1 from public.user_roles
      where user_roles.user_id = (select auth.uid())
        and user_roles.role::text = 'admin'
    )
  );

drop policy if exists "Admins delete site assets" on storage.objects;
create policy "Admins delete site assets"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'site-assets'
    and exists (
      select 1 from public.user_roles
      where user_roles.user_id = (select auth.uid())
        and user_roles.role::text = 'admin'
    )
  );
