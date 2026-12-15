-- Only after restoring the disposable fixture, never on a customer database.
begin;
set local role authenticated;
select set_config('request.jwt.claim.sub','b0000000-0000-0000-0000-000000000001',true);
do $$
begin
 if (select array_agg(document_language order by version_number)
     from ad_professional.assessment_versions) is distinct from array['fr','en']
 or exists(select from ad_professional.organizations where display_name <> 'Organisation fictive A')
 or has_table_privilege(current_user,'ad_professional.assessment_versions','INSERT,UPDATE,DELETE')
 then raise exception 'Restored member A scope incorrect'; end if;
end $$;
select set_config('request.jwt.claim.sub','b0000000-0000-0000-0000-000000000002',true);
do $$
begin
 if (select array_agg(document_language) from ad_professional.assessment_versions)
    is distinct from array['de'] then raise exception 'Restored member B scope incorrect'; end if;
end $$;
reset role;
set local role ad_version_writer;
do $$
begin
 if ad_professional.append_version('a0000000-0000-0000-0000-000000000002',
  'c0000000-0000-0000-0000-000000000002',1,'r2','i2','fr',date '2026-12-15')
  is distinct from 2 then raise exception 'Restored numbering incorrect'; end if;
end $$;
rollback;
