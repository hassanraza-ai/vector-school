-- Run against an isolated Supabase database after applying the migration.
-- psql -X -v ON_ERROR_STOP=1 -f supabase/tests/academy_account_progress.sql
begin;
-- Exercise underlying RLS independently of the RPC-only production write grants.
grant insert, update, delete on public.academy_lesson_progress, public.academy_project_progress,
  public.academy_lesson_notes, public.academy_lesson_review to authenticated;

create function pg_temp.expect_denied(operation text) returns void
language plpgsql
as $$
begin
  execute operation;
  raise exception 'Expected access to be denied for %', operation;
exception
  when insufficient_privilege then null;
end
$$;

insert into auth.users (id) values
  ('10000000-0000-0000-0000-000000000001'),
  ('10000000-0000-0000-0000-000000000002');

-- Give both accounts the same lesson and project IDs.
set local role authenticated;
set local request.jwt.claims = '{"sub":"10000000-0000-0000-0000-000000000002","is_anonymous":false}';
insert into public.academy_lesson_progress (user_id, lesson_id)
  values ('10000000-0000-0000-0000-000000000002', 'lesson');
insert into public.academy_project_progress (user_id, project_id, updated_at)
  values ('10000000-0000-0000-0000-000000000002', 'project', '2026-12-12T12:00:00Z');
insert into public.academy_lesson_notes (user_id, lesson_id, notes)
  values ('10000000-0000-0000-0000-000000000002', 'lesson', 'second account');
insert into public.academy_lesson_review (user_id, lesson_id, review_due)
  values ('10000000-0000-0000-0000-000000000002', 'lesson', '2026-12-13');

set local request.jwt.claims = '{"sub":"10000000-0000-0000-0000-000000000001","is_anonymous":false}';
insert into public.academy_lesson_progress (user_id, lesson_id, attempts) values (
  '10000000-0000-0000-0000-000000000001',
  'lesson',
  '[{"itemId":"lesson-review-1","correct":true,"at":"2026-12-13T12:00:00.000Z","reviewDay":"2026-12-13"}]'
);
insert into public.academy_project_progress (user_id, project_id, updated_at, levels)
  values ('10000000-0000-0000-0000-000000000001', 'project', '2026-12-12T12:00:00Z', '{"evaluation":"emerging"}');
insert into public.academy_lesson_notes (user_id, lesson_id, notes)
  values ('10000000-0000-0000-0000-000000000001', 'lesson', 'first account');
insert into public.academy_lesson_review (user_id, lesson_id, review_due)
  values ('10000000-0000-0000-0000-000000000001', 'lesson', '2026-12-13');

do $$
declare
  own_id constant uuid := '10000000-0000-0000-0000-000000000001';
  other_id constant uuid := '10000000-0000-0000-0000-000000000002';
  check_case record;
  visible_users uuid[];
  affected integer;
begin
  for check_case in
    select * from (values
      ('academy_lesson_progress', 'last_section', '''practice''', 'lesson_id', '''other-lesson'''),
      ('academy_project_progress', 'reflection', '''improved''', 'project_id, updated_at', '''other-project'', now()'),
      ('academy_lesson_notes', 'notes', '''updated note''', 'lesson_id, notes', '''lesson'', ''cross-account note'''),
      ('academy_lesson_review', 'review_due', '''2026-12-14''', 'lesson_id, review_due', '''lesson'', ''2026-12-14''')
    ) as cases(table_name, changed_column, changed_value, insert_columns, insert_values)
  loop
    execute format('select array_agg(user_id) from public.%I', check_case.table_name) into visible_users;
    if visible_users is distinct from array[own_id] then
      raise exception '% exposed an unexpected set of owners: %', check_case.table_name, visible_users;
    end if;

    execute format('update public.%I set %I = %s where user_id = $1',
      check_case.table_name, check_case.changed_column, check_case.changed_value) using own_id;
    get diagnostics affected = row_count;
    if affected <> 1 then
      raise exception 'Owner could not update %', check_case.table_name;
    end if;

    execute format('update public.%I set %I = %s where user_id = $1',
      check_case.table_name, check_case.changed_column, check_case.changed_value) using other_id;
    get diagnostics affected = row_count;
    if affected <> 0 then
      raise exception 'Cross-account update succeeded for %', check_case.table_name;
    end if;

    execute format('delete from public.%I where user_id = $1', check_case.table_name) using other_id;
    get diagnostics affected = row_count;
    if affected <> 0 then
      raise exception 'Cross-account delete succeeded for %', check_case.table_name;
    end if;

    perform pg_temp.expect_denied(format('update public.%I set user_id = %L where user_id = %L',
      check_case.table_name, other_id, own_id));
    perform pg_temp.expect_denied(format('insert into public.%I (user_id, %s) values (%L, %s)',
      check_case.table_name, check_case.insert_columns, other_id, check_case.insert_values));
    perform pg_temp.expect_denied(format('truncate public.%I', check_case.table_name));
  end loop;
end
$$;

set local request.jwt.claims = '{"sub":"10000000-0000-0000-0000-000000000001","is_anonymous":true}';
do $$
declare
  table_name text;
  affected integer;
begin
  foreach table_name in array array[
    'academy_lesson_progress', 'academy_project_progress', 'academy_lesson_notes', 'academy_lesson_review'
  ] loop
    execute format('select count(*) from public.%I', table_name) into affected;
    if affected <> 0 then raise exception 'Anonymous Auth user could read %', table_name; end if;
    execute format('update public.%I set user_id = user_id', table_name);
    get diagnostics affected = row_count;
    if affected <> 0 then raise exception 'Anonymous Auth user could update %', table_name; end if;
    execute format('delete from public.%I', table_name);
    get diagnostics affected = row_count;
    if affected <> 0 then raise exception 'Anonymous Auth user could delete from %', table_name; end if;
    perform pg_temp.expect_denied(format('insert into public.%I (user_id) values (%L)',
      table_name, '10000000-0000-0000-0000-000000000001'));
  end loop;
end
$$;

set local role anon;
set local request.jwt.claims = '{}';
do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'academy_lesson_progress', 'academy_project_progress', 'academy_lesson_notes', 'academy_lesson_review'
  ] loop
    perform pg_temp.expect_denied(format('select * from public.%I', table_name));
    perform pg_temp.expect_denied(format('insert into public.%I default values', table_name));
    perform pg_temp.expect_denied(format('update public.%I set user_id = user_id', table_name));
    perform pg_temp.expect_denied(format('delete from public.%I', table_name));
  end loop;
end
$$;

set local role authenticated;
set local request.jwt.claims = '{"sub":"10000000-0000-0000-0000-000000000001","is_anonymous":false}';
do $$
declare
  table_name text;
  affected integer;
begin
  foreach table_name in array array[
    'academy_lesson_review', 'academy_lesson_notes', 'academy_project_progress', 'academy_lesson_progress'
  ] loop
    execute format('delete from public.%I', table_name);
    get diagnostics affected = row_count;
    if affected <> 1 then raise exception 'Owner could not delete from %', table_name; end if;
  end loop;
end
$$;

reset role;
delete from auth.users where id = '10000000-0000-0000-0000-000000000002';
do $$
begin
  if exists (select from public.academy_lesson_progress where lesson_id = 'lesson' and user_id in (
    '10000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000002'
  )) or exists (select from public.academy_project_progress where project_id = 'project' and user_id in (
    '10000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000002'
  )) or exists (select from public.academy_lesson_notes where lesson_id = 'lesson' and user_id in (
    '10000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000002'
  )) or exists (select from public.academy_lesson_review where lesson_id = 'lesson' and user_id in (
    '10000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000002'
  )) then raise exception 'Deleting the test accounts left learning records behind'; end if;
end
$$;

select '1..1';
select 'ok 1 - account learning records obey role and owner boundaries';
rollback;
