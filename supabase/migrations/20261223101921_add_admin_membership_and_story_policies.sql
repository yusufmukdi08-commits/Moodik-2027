-- Membership is provisioned only by a trusted database administrator.
create table public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
comment on table public.admin_users is 'Explicit admin membership by authenticated user UUID; never self-assigned.';
alter table public.admin_users enable row level security;
revoke all on table public.admin_users from public, anon, authenticated;
grant select (user_id) on public.admin_users to authenticated;
grant select, insert, update, delete on public.admin_users to service_role;
create policy "Read own admin membership" on public.admin_users for select to authenticated
  using ((select auth.uid()) = user_id);

grant insert (id, name, destination, message, story, photo_url, sort_order, published, is_demo)
  on public.stories to authenticated;
grant update (name, destination, message, story, photo_url, sort_order, published, is_demo)
  on public.stories to authenticated;
create policy "Admins read all stories" on public.stories for select to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));
create policy "Admins insert stories" on public.stories for insert to authenticated
  with check (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));
create policy "Admins update stories" on public.stories for update to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));
