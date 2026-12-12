-- A cleared account keeps only revision metadata until auth.users deletion.
create table public.academy_revision (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 0,
  cleared_at_revision bigint not null default 0
);
alter table public.academy_revision enable row level security;
revoke all on public.academy_revision from public, anon, authenticated, service_role;

-- Every mutation must advance the revision, including changes to child rows.
revoke insert, update, delete on public.academy_lesson_progress,
  public.academy_project_progress, public.academy_lesson_notes,
  public.academy_lesson_review from authenticated;

create function public.academy_sync(
  expected_user uuid, operation text, expected_revision bigint default null, payload jsonb default null
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  owner_id constant uuid := auth.uid();
  state public.academy_revision;
  lessons jsonb;
  projects jsonb;
begin
  if owner_id is null or expected_user is distinct from owner_id
      or (auth.jwt()->>'is_anonymous') is distinct from 'false' then
    raise insufficient_privilege;
  end if;
  if operation is null or operation not in ('read', 'save', 'clear') then
    raise exception 'Unknown operation';
  end if;

  insert into public.academy_revision(user_id) values (owner_id) on conflict do nothing;
  select * into strict state from public.academy_revision where user_id = owner_id for update;
  if operation <> 'read' then
    if expected_revision is distinct from state.revision then
      raise sqlstate 'PT409' using message = 'Review current account revision';
    end if;
    if operation = 'save' and (
      payload->'version' is distinct from '1'::jsonb
      or jsonb_typeof(payload->'lessons') is distinct from 'object'
      or jsonb_typeof(coalesce(payload->'projects', '{}'::jsonb)) <> 'object'
      or octet_length(payload::text) > 5242880
    ) then
      raise exception 'Invalid or oversized study backup';
    end if;
    delete from public.academy_lesson_progress where user_id = owner_id;
    delete from public.academy_project_progress where user_id = owner_id;
    if operation = 'save' then
      insert into public.academy_lesson_progress
        (user_id,lesson_id,attempts,prediction,reflection,last_section,last_accessed)
      select owner_id,key,value->'attempts',value->>'prediction',value->>'reflection',
        value->>'lastSection',nullif(value->>'lastAccessed','')::timestamptz
      from jsonb_each(payload->'lessons');
      insert into public.academy_lesson_notes(user_id,lesson_id,notes)
      select owner_id,key,value->>'notes' from jsonb_each(payload->'lessons') where value ? 'notes';
      insert into public.academy_lesson_review(user_id,lesson_id,review_due)
      select owner_id,key,(value->>'reviewDue')::date from jsonb_each(payload->'lessons') where value ? 'reviewDue';
      insert into public.academy_project_progress(user_id,project_id,levels,reflection,updated_at)
      select owner_id,key,value->'levels',value->>'reflection',(value->>'updatedAt')::timestamptz
      from jsonb_each(payload->'projects');
    end if;
    update public.academy_revision set revision = revision + 1,
      cleared_at_revision = case when operation = 'clear' then revision + 1 else cleared_at_revision end
      where user_id = owner_id returning * into state;
  end if;

  select coalesce(jsonb_object_agg(p.lesson_id, jsonb_strip_nulls(jsonb_build_object(
    'attempts',p.attempts,'prediction',p.prediction,'reflection',p.reflection,
    'lastSection',p.last_section,'notes',n.notes,'reviewDue',r.review_due,
    'lastAccessed',coalesce(to_char(p.last_accessed at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),'')
  ))), '{}'::jsonb) into lessons
  from public.academy_lesson_progress p
    left join public.academy_lesson_notes n using (user_id, lesson_id)
    left join public.academy_lesson_review r using (user_id, lesson_id)
  where p.user_id = owner_id;
  select coalesce(jsonb_object_agg(project_id,jsonb_build_object(
    'levels',levels,'reflection',reflection,
    'updatedAt',to_char(updated_at at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
  )), '{}'::jsonb) into projects from public.academy_project_progress where user_id = owner_id;
  return jsonb_build_object('revision',state.revision,'cleared',state.cleared_at_revision,
    'progress',jsonb_build_object('version',1,'lessons',lessons,'projects',projects));
end
$$;
revoke all on function public.academy_sync(uuid,text,bigint,jsonb) from public, anon, service_role;
grant execute on function public.academy_sync(uuid,text,bigint,jsonb) to authenticated;
