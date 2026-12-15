-- Disposable database only. Exercise the same subject across role transitions.
begin;
insert into auth.users values ('b0000000-0000-0000-0000-000000000001');
insert into ad_professional.organizations(id,display_name) values
 ('a0000000-0000-0000-0000-000000000001','Test A'),
 ('a0000000-0000-0000-0000-000000000002','Test B');
insert into ad_professional.memberships values
 ('a0000000-0000-0000-0000-000000000001','b0000000-0000-0000-0000-000000000001');
insert into ad_professional.systems(organization_id,id,display_name)
 select id,'c0000000-0000-0000-0000-000000000001',display_name
 from ad_professional.organizations;
select set_config('request.jwt.claim.sub','b0000000-0000-0000-0000-000000000001',true);
set local role authenticated;
do $$
begin
 if pg_has_role(current_user,'ad_version_writer','MEMBER') then
  raise exception 'Client can assume writer role';
 end if;
 begin
  perform ad_professional.append_version('a0000000-0000-0000-0000-000000000001',
   'c0000000-0000-0000-0000-000000000001',0,'r','i','fr',current_date);
  raise exception 'Client could append';
 exception when insufficient_privilege then null;
 end;
end $$;
reset role;
set local role ad_version_writer;
do $$
declare
 a uuid := 'a0000000-0000-0000-0000-000000000001';
 s uuid := 'c0000000-0000-0000-0000-000000000001';
 lang text;
 n integer := 0;
begin
 foreach lang in array array['fr','en','de'] loop
  if ad_professional.append_version(a,s,n,'rules-'||n,'i',lang,date '2026-12-15')
     is distinct from n+1 then raise exception 'Wrong number'; end if;
  n := n+1;
 end loop;
 begin
  perform ad_professional.append_version(a,s,2,'r','i','fr',current_date);
  raise exception 'Stale write';
 exception when serialization_failure then null;
 end;
 begin
  perform ad_professional.append_version(a,s,3,'r','i','es',current_date);
  raise exception 'Invalid language';
 exception when check_violation then null;
 end;
 begin
  perform ad_professional.append_version('a0000000-0000-0000-0000-000000000002',
    s,0,'r','i','fr',current_date);
  raise exception 'Cross-organization append';
 exception when insufficient_privilege then null;
 end;
 if has_table_privilege(current_user,'ad_professional.assessment_versions','UPDATE,DELETE,TRUNCATE')
 or (select array_agg(document_language order by version_number)
     from ad_professional.assessment_versions) is distinct from array['fr','en','de']
 then raise exception 'History not protected'; end if;
end $$;
reset role;
update ad_professional.systems set archived_at=now();
set local role ad_version_writer;
do $$
begin
 perform ad_professional.append_version('a0000000-0000-0000-0000-000000000001',
  'c0000000-0000-0000-0000-000000000001',3,'r','i','fr',current_date);
 raise exception 'Archived system accepted';
exception when insufficient_privilege then null;
end $$;
reset role;
update ad_professional.systems set archived_at=null;
delete from ad_professional.memberships;
set local role ad_version_writer;
do $$
begin
 perform ad_professional.append_version('a0000000-0000-0000-0000-000000000001',
  'c0000000-0000-0000-0000-000000000001',3,'r','i','fr',current_date);
 raise exception 'Revoked member accepted';
exception when insufficient_privilege then null;
end $$;
reset role;
rollback;
