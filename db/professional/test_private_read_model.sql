-- Run only against the fresh fixture from test_bootstrap.sql + 001_private_read_model.sql.
begin;
insert into auth.users(id) values ('b0000000-0000-0000-0000-000000000001'),
 ('b0000000-0000-0000-0000-000000000002'), ('b0000000-0000-0000-0000-000000000003');
insert into ad_professional.organizations(id,display_name) values
 ('a0000000-0000-0000-0000-000000000001','Organisation fictive A'),
 ('a0000000-0000-0000-0000-000000000002','Organisation fictive B');
insert into ad_professional.memberships values
 ('a0000000-0000-0000-0000-000000000001','b0000000-0000-0000-0000-000000000001'),
 ('a0000000-0000-0000-0000-000000000002','b0000000-0000-0000-0000-000000000002');
insert into ad_professional.systems(organization_id,id,display_name) values
 ('a0000000-0000-0000-0000-000000000001','c0000000-0000-0000-0000-000000000001','Système fictif A'),
 ('a0000000-0000-0000-0000-000000000002','c0000000-0000-0000-0000-000000000002','Système fictif B');
insert into ad_professional.assessment_versions
 (organization_id,system_id,version_number,ruleset_version,intake_version,document_language,reference_date)
 values
 ('a0000000-0000-0000-0000-000000000001','c0000000-0000-0000-0000-000000000001',1,'rules-1','intake-1','fr','2026-12-07'),
 ('a0000000-0000-0000-0000-000000000001','c0000000-0000-0000-0000-000000000001',2,'rules-2','intake-1','en','2026-12-07'),
 ('a0000000-0000-0000-0000-000000000002','c0000000-0000-0000-0000-000000000002',1,'rules-1','intake-1','de','2026-12-07');

do $$
begin
 if (select count(*) from pg_class where relnamespace='ad_professional'::regnamespace
     and relkind='r' and relrowsecurity and relforcerowsecurity) <> 4 then
  raise exception 'RLS missing or not forced';
 end if;
 begin
  insert into ad_professional.assessment_versions
   (organization_id,system_id,version_number,ruleset_version,intake_version,document_language,reference_date)
   values ('a0000000-0000-0000-0000-000000000001','c0000000-0000-0000-0000-000000000002',
     2,'rules-1','intake-1','en','2026-12-07');
  raise exception 'Cross-organization relationship accepted';
 exception when foreign_key_violation then null;
 end;
end $$;

set local role authenticated;
select set_config('request.jwt.claim.sub','b0000000-0000-0000-0000-000000000001',true);
do $$
begin
 if (select array_agg(display_name) from ad_professional.organizations)
     is distinct from array['Organisation fictive A']
 or (select array_agg(display_name) from ad_professional.systems)
     is distinct from array['Système fictif A']
 or (select array_agg(version_number order by version_number) from ad_professional.assessment_versions)
     is distinct from array[1,2]
 or (select count(*) from ad_professional.memberships) <> 1
 or exists (select from ad_professional.systems where id='c0000000-0000-0000-0000-000000000002')
 then raise exception 'Unexpected scope for member A'; end if;
end $$;

select set_config('request.jwt.claim.sub','b0000000-0000-0000-0000-000000000002',true);
do $$
begin
 if (select array_agg(display_name) from ad_professional.organizations)
     is distinct from array['Organisation fictive B']
 or (select array_agg(display_name) from ad_professional.systems)
     is distinct from array['Système fictif B']
 or (select array_agg(document_language) from ad_professional.assessment_versions)
     is distinct from array['de']
 or (select count(*) from ad_professional.memberships) <> 1
 then raise exception 'Unexpected scope for member B'; end if;
end $$;

select set_config('request.jwt.claim.sub','b0000000-0000-0000-0000-000000000003',true);
do $$
begin
 if exists(select from ad_professional.organizations)
 or exists(select from ad_professional.systems)
 or exists(select from ad_professional.memberships)
 or exists(select from ad_professional.assessment_versions)
 then raise exception 'Data visible to nonmember'; end if;
end $$;

select set_config('request.jwt.claim.sub','',true);
do $$
begin
 if exists(select from ad_professional.organizations)
 or exists(select from ad_professional.systems)
 or exists(select from ad_professional.memberships)
 or exists(select from ad_professional.assessment_versions)
 then raise exception 'Data visible without subject'; end if;
end $$;

reset role;
do $$
declare t text; verb text;
begin
 foreach t in array array['organizations','memberships','systems','assessment_versions'] loop
  foreach verb in array array['INSERT','UPDATE','DELETE','TRUNCATE','REFERENCES','TRIGGER'] loop
   if has_table_privilege('authenticated','ad_professional.'||t,verb) then
    raise exception 'Unexpected authenticated privilege % on %', verb, t;
   end if;
  end loop;
  if has_table_privilege('anon','ad_professional.'||t,'SELECT')
   or has_table_privilege('service_role','ad_professional.'||t,'SELECT')
   then raise exception 'Unexpected generic role read on %', t; end if;
 end loop;
 if has_schema_privilege('anon','ad_professional','USAGE')
  or has_schema_privilege('service_role','ad_professional','USAGE')
  or has_schema_privilege('authenticated','ad_professional','CREATE')
 then raise exception 'Unexpected schema privilege'; end if;
end $$;

-- Removing access takes effect from the relationship table, not a stale role in a token.
delete from ad_professional.memberships
 where user_id='b0000000-0000-0000-0000-000000000001';
set local role authenticated;
select set_config('request.jwt.claim.sub','b0000000-0000-0000-0000-000000000001',true);
do $$
begin
 if exists(select from ad_professional.organizations)
 or exists(select from ad_professional.systems)
 or exists(select from ad_professional.assessment_versions)
 then raise exception 'Revoked relationship still grants data'; end if;
end $$;
reset role;
rollback;
