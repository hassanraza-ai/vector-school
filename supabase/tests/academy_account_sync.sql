begin;
insert into auth.users(id) values ('10000000-0000-0000-0000-000000000001'), ('10000000-0000-0000-0000-000000000002');
set local role authenticated;
set local request.jwt.claims = '{"sub":"10000000-0000-0000-0000-000000000001","is_anonymous":false}';
do $$
declare
  me constant uuid := auth.uid();
  other constant uuid := '10000000-0000-0000-0000-000000000002';
  draft constant jsonb := '{"version":1,"lessons":{"lesson":{"notes":"private","attempts":[],"reflection":"","prediction":"","lastSection":"practice","lastAccessed":"2026-12-12T10:00:00.001Z","reviewDue":"2026-12-13"}},"projects":{"project":{"reflection":"","levels":{"quality":"emerging"},"updatedAt":"2026-12-12T10:00:00.000Z"}}}';
  saved jsonb;
begin
  if has_function_privilege('anon','public.academy_sync(uuid,text,bigint,jsonb)','EXECUTE')
    or has_table_privilege('authenticated','public.academy_lesson_notes','UPDATE') then
    raise exception 'unexpected direct grants';
  end if;
  begin
    perform public.academy_sync(other,'read');
    raise exception 'owner mismatch accepted';
  exception when insufficient_privilege then null;
  end;
  saved := public.academy_sync(me,'save',0,draft);
  if saved->'progress' is distinct from draft then raise exception 'roundtrip failed %', saved; end if;
  begin
    perform public.academy_sync(me,'save',1,jsonb_set(draft,'{lessons,lesson,attempts}','{}'));
    raise exception 'bad payload accepted';
  exception when check_violation then null;
  end;
  if public.academy_sync(me,'read') is distinct from saved then raise exception 'partial write'; end if;
  perform set_config('request.jwt.claims',jsonb_build_object('sub',other,'is_anonymous',false)::text,true);
  if public.academy_sync(other,'read')#>'{progress,lessons}' is distinct from '{}'::jsonb then raise exception 'cross-account leak'; end if;
  perform set_config('request.jwt.claims',jsonb_build_object('sub',me,'is_anonymous',false)::text,true);
  saved := public.academy_sync(me,'clear',1);
  if saved is distinct from '{"revision":2,"cleared":2,"progress":{"version":1,"lessons":{},"projects":{}}}'::jsonb then raise exception 'clear failed'; end if;
  begin
    perform public.academy_sync(me,'save',1,draft);
    raise exception 'stale update accepted';
  exception when sqlstate 'PT409' then null;
  end;
  perform set_config('request.jwt.claims',jsonb_build_object('sub',me,'is_anonymous',true)::text,true);
  begin
    perform public.academy_sync(me,'read');
    raise exception 'anonymous session accepted';
  exception when insufficient_privilege then null;
  end;
end
$$;
rollback;
