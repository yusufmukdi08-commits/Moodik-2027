create table public.stories (
  id text primary key check (id ~ '^MDK-[0-9]+$'),
  name text not null check (length(trim(name)) > 0),
  destination text not null check (length(trim(destination)) > 0),
  message text not null check (length(trim(message)) > 0),
  story text not null check (length(trim(story)) > 0),
  photo_url text,
  sort_order integer not null default 0,
  published boolean not null default false,
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);
comment on table public.stories is 'Public-facing stories only; never store private registration details here.';
comment on column public.stories.is_demo is 'True for fictional sample stories; do not count as actual registrations.';
alter table public.stories enable row level security;
revoke all on table public.stories from public, anon, authenticated;
grant select (id, name, destination, message, story, photo_url, sort_order, published, is_demo) on public.stories to anon, authenticated;
grant select, insert, update, delete on public.stories to service_role;
create policy "Read published stories" on public.stories
  for select to anon, authenticated
  using (published = true);
create index stories_published_order_idx on public.stories (sort_order, id) where published = true;
