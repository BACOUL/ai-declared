-- Disposable Professional DB only. Never grant this role to a client.
begin;
create role ad_version_writer nologin inherit nobypassrls;
grant authenticated to ad_version_writer;
grant insert (organization_id, system_id, version_number, ruleset_version,
              intake_version, document_language, reference_date)
 on ad_professional.assessment_versions to ad_version_writer;

-- The systems SELECT policy checks live membership through auth.uid().
create policy append_active_system on ad_professional.assessment_versions
 for insert to ad_version_writer with check (
  exists (select from ad_professional.systems s
          where s.organization_id = assessment_versions.organization_id
            and s.id = assessment_versions.system_id and s.archived_at is null)
 );

create function ad_professional.append_version(
 p_org uuid, p_system uuid, p_expected integer, p_rules text,
 p_intake text, p_language text, p_date date
) returns integer language plpgsql security invoker set search_path = '' as $$
declare current_number integer;
begin
 if not exists (select from ad_professional.systems
                where organization_id = p_org and id = p_system and archived_at is null)
 then raise exception 'System unavailable' using errcode = '42501'; end if;

 select coalesce(max(version_number), 0) into current_number
 from ad_professional.assessment_versions
 where organization_id = p_org and system_id = p_system;

 if p_expected is distinct from current_number then
  raise exception 'Version conflict' using errcode = '40001';
 end if;

 -- Two concurrent writers can read the same number. Only one PK can commit.
 begin
  insert into ad_professional.assessment_versions
   (organization_id, system_id, version_number, ruleset_version,
    intake_version, document_language, reference_date)
  values (p_org, p_system, current_number + 1, p_rules, p_intake, p_language, p_date);
 exception when unique_violation then
  raise exception 'Version conflict' using errcode = '40001';
 end;
 return current_number + 1;
end $$;

revoke all on function ad_professional.append_version(uuid,uuid,integer,text,text,text,date)
 from public, anon, authenticated, service_role;
grant execute on function ad_professional.append_version(uuid,uuid,integer,text,text,text,date)
 to ad_version_writer;
commit;
