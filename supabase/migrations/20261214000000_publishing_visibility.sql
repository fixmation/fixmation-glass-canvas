create table if not exists public.site_settings (
  key text primary key,
  value boolean not null default false
);

alter table public.site_settings enable row level security;

grant select on public.site_settings to anon, authenticated;
grant update on public.site_settings to authenticated;

drop policy if exists "Site settings are publicly readable" on public.site_settings;
create policy "Site settings are publicly readable"
  on public.site_settings for select
  using (true);

drop policy if exists "Admins update site settings" on public.site_settings;
create policy "Admins update site settings"
  on public.site_settings for update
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

insert into public.site_settings (key, value)
values ('book_publishing_enabled', false)
on conflict (key) do nothing;
