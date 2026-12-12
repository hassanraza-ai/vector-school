-- Version 1 learning records. Apply only to the optional account backend.
-- Cross-device writes across these tables will need a single transaction with an
-- account revision check when the sync transport is added.

create table public.academy_lesson_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id text not null check (lesson_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  attempts jsonb not null default '[]'::jsonb check (jsonb_typeof(attempts) = 'array'),
  prediction text not null default '' check (char_length(prediction) <= 1000),
  reflection text not null default '' check (char_length(reflection) <= 1000),
  last_section text not null default '' check (last_section = '' or last_section ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  last_accessed timestamptz check (isfinite(last_accessed)),
  primary key (user_id, lesson_id)
);

create table public.academy_project_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  project_id text not null check (project_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  levels jsonb not null default '{}'::jsonb check (jsonb_typeof(levels) = 'object'),
  reflection text not null default '' check (char_length(reflection) <= 4000),
  updated_at timestamptz not null check (isfinite(updated_at)),
  primary key (user_id, project_id)
);

create table public.academy_lesson_notes (
  user_id uuid not null,
  lesson_id text not null,
  notes text not null check (char_length(notes) <= 4000),
  primary key (user_id, lesson_id),
  foreign key (user_id, lesson_id)
    references public.academy_lesson_progress (user_id, lesson_id) on delete cascade
);

-- The first due date anchors the existing review scheduler. Dated review
-- attempts stay in the lesson's attempt history with their reviewDay values.
create table public.academy_lesson_review (
  user_id uuid not null,
  lesson_id text not null,
  review_due date not null check (isfinite(review_due)),
  primary key (user_id, lesson_id),
  foreign key (user_id, lesson_id)
    references public.academy_lesson_progress (user_id, lesson_id) on delete cascade
);

alter table public.academy_lesson_progress enable row level security;
alter table public.academy_project_progress enable row level security;
alter table public.academy_lesson_notes enable row level security;
alter table public.academy_lesson_review enable row level security;

revoke all privileges on table
  public.academy_lesson_progress,
  public.academy_project_progress,
  public.academy_lesson_notes,
  public.academy_lesson_review
from public, anon, authenticated, service_role;

grant select, insert, update, delete on table
  public.academy_lesson_progress,
  public.academy_project_progress,
  public.academy_lesson_notes,
  public.academy_lesson_review
to authenticated;

-- Supabase Auth also gives anonymous sign-ins the authenticated database role.
-- Require the permanent-user claim as well as matching the token's user ID.
create policy select_own_lesson_progress on public.academy_lesson_progress for select to authenticated
  using ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');
create policy insert_own_lesson_progress on public.academy_lesson_progress for insert to authenticated
  with check ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');
create policy update_own_lesson_progress on public.academy_lesson_progress for update to authenticated
  using ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false')
  with check ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');
create policy delete_own_lesson_progress on public.academy_lesson_progress for delete to authenticated
  using ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');

create policy select_own_project_progress on public.academy_project_progress for select to authenticated
  using ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');
create policy insert_own_project_progress on public.academy_project_progress for insert to authenticated
  with check ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');
create policy update_own_project_progress on public.academy_project_progress for update to authenticated
  using ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false')
  with check ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');
create policy delete_own_project_progress on public.academy_project_progress for delete to authenticated
  using ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');

create policy select_own_lesson_notes on public.academy_lesson_notes for select to authenticated
  using ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');
create policy insert_own_lesson_notes on public.academy_lesson_notes for insert to authenticated
  with check ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');
create policy update_own_lesson_notes on public.academy_lesson_notes for update to authenticated
  using ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false')
  with check ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');
create policy delete_own_lesson_notes on public.academy_lesson_notes for delete to authenticated
  using ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');

create policy select_own_lesson_review on public.academy_lesson_review for select to authenticated
  using ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');
create policy insert_own_lesson_review on public.academy_lesson_review for insert to authenticated
  with check ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');
create policy update_own_lesson_review on public.academy_lesson_review for update to authenticated
  using ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false')
  with check ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');
create policy delete_own_lesson_review on public.academy_lesson_review for delete to authenticated
  using ((select auth.uid()) = user_id and (select auth.jwt() ->> 'is_anonymous') = 'false');
