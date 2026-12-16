create table if not exists public.site_content (
  id smallint primary key default 1 check (id = 1),
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_content enable row level security;
revoke all on public.site_content from anon, authenticated;
grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;

create policy "Public can read site content"
  on public.site_content for select to anon, authenticated
  using (true);

create policy "Admin can create site content"
  on public.site_content for insert to authenticated
  with check ((select auth.jwt()->'app_metadata'->>'role') = 'admin');

create policy "Admin can update site content"
  on public.site_content for update to authenticated
  using ((select auth.jwt()->'app_metadata'->>'role') = 'admin')
  with check ((select auth.jwt()->'app_metadata'->>'role') = 'admin');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-media', 'site-media', true, 10485760, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public = true, file_size_limit = 10485760,
  allowed_mime_types = array['image/jpeg','image/png','image/webp','image/avif'];

create policy "Public can read site media"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'site-media');

create policy "Admin can upload site media"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'site-media' and (select auth.jwt()->'app_metadata'->>'role') = 'admin');

create policy "Admin can update site media"
  on storage.objects for update to authenticated
  using (bucket_id = 'site-media' and (select auth.jwt()->'app_metadata'->>'role') = 'admin')
  with check (bucket_id = 'site-media' and (select auth.jwt()->'app_metadata'->>'role') = 'admin');

create policy "Admin can delete site media"
  on storage.objects for delete to authenticated
  using (bucket_id = 'site-media' and (select auth.jwt()->'app_metadata'->>'role') = 'admin');
