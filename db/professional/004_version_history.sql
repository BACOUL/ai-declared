-- Disposable Professional DB only. Read with the caller's row policies.
begin;
create function ad_professional.version_history(
 p_org uuid, p_system uuid, p_before integer default null, p_limit integer default 20
) returns table (
 version_number integer, document_language text, reference_date date,
 ruleset_version text, intake_version text, created_at timestamptz
) language plpgsql stable security invoker set search_path = '' as $history$
begin
 if p_limit is null or p_limit not between 1 and 50 or p_before <= 0 then
  raise exception 'Invalid history page' using errcode = '22023';
 end if;
 return query
 select v.version_number, v.document_language, v.reference_date,
        v.ruleset_version, v.intake_version, v.created_at
 from ad_professional.assessment_versions v
 where v.organization_id = p_org and v.system_id = p_system
   and (p_before is null or v.version_number < p_before)
 order by v.version_number desc
 limit p_limit;
end
$history$;
revoke all on function ad_professional.version_history(uuid,uuid,integer,integer)
 from public, anon, service_role;
grant execute on function ad_professional.version_history(uuid,uuid,integer,integer)
 to authenticated;
commit;
