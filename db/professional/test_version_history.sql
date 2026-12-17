-- Only on the restored test_backup_seed fixture.
begin;
do $permissions$
declare
 fn regprocedure := 'ad_professional.version_history(uuid,uuid,integer,integer)';
begin
 if has_function_privilege('anon',fn,'EXECUTE')
 or has_function_privilege('service_role',fn,'EXECUTE')
 or (select prosecdef from pg_proc where oid = fn)
 then raise exception 'Unexpected history privileges'; end if;
end
$permissions$;

set local role authenticated;
select set_config('request.jwt.claim.sub','',true);
do $anonymous$
begin
 if exists (select from ad_professional.version_history(
  'a0000000-0000-0000-0000-000000000001','c0000000-0000-0000-0000-000000000001'))
 then raise exception 'Missing identity exposed history'; end if;
end
$anonymous$;

select set_config('request.jwt.claim.sub','b0000000-0000-0000-0000-000000000001',true);
do $first$
declare
 org uuid := 'a0000000-0000-0000-0000-000000000001';
 sys uuid := 'c0000000-0000-0000-0000-000000000001';
 bad integer;
begin
 if array(select document_language from ad_professional.version_history(org,sys))
    <> array['en','fr']
 or array(select version_number from ad_professional.version_history(org,sys,null,1))
    <> array[2]
 or exists (select from ad_professional.version_history(
  'a0000000-0000-0000-0000-000000000002','c0000000-0000-0000-0000-000000000002'))
 or exists (select from ad_professional.version_history(org,'c0000000-0000-0000-0000-000000000002'))
 then raise exception 'Incorrect scope or first page'; end if;
 foreach bad in array array[null,0,-1,51] loop
  begin
   perform 1 from ad_professional.version_history(org,sys,null,bad);
   raise exception 'Accepted invalid size %',bad;
  exception when invalid_parameter_value then null;
  end;
 end loop;
 begin
  perform 1 from ad_professional.version_history(org,sys,0);
  raise exception 'Accepted invalid cursor';
 exception when invalid_parameter_value then null;
 end;
end
$first$;

reset role;
set local role ad_version_writer;
select ad_professional.append_version('a0000000-0000-0000-0000-000000000001',
 'c0000000-0000-0000-0000-000000000001',2,'r3','i3','de',date '2026-12-17');
reset role;
set local role authenticated;
do $second$
declare
 org uuid := 'a0000000-0000-0000-0000-000000000001';
 sys uuid := 'c0000000-0000-0000-0000-000000000001';
begin
 if array(select version_number from ad_professional.version_history(org,sys,null,50))
    <> array[3,2,1]
 or array(select version_number from ad_professional.version_history(org,sys,2,1))
    <> array[1]
 or exists (select from ad_professional.version_history(org,sys,1))
 then raise exception 'Unstable cursor after append'; end if;
end
$second$;

reset role;
delete from ad_professional.memberships where organization_id = 'a0000000-0000-0000-0000-000000000001'
 and user_id = 'b0000000-0000-0000-0000-000000000001';
set local role authenticated;
do $revoked$
begin
 if exists (select from ad_professional.version_history(
  'a0000000-0000-0000-0000-000000000001','c0000000-0000-0000-0000-000000000001',2,1))
 then raise exception 'Cursor retained access after revocation'; end if;
end
$revoked$;
select set_config('request.jwt.claim.sub','b0000000-0000-0000-0000-000000000002',true);
do $other$
begin
 if array(select document_language from ad_professional.version_history(
  'a0000000-0000-0000-0000-000000000002','c0000000-0000-0000-0000-000000000002'))
  <> array['de'] then raise exception 'Incorrect member B history'; end if;
end
$other$;
rollback;
