-- Disposable Professional DB only. Lock both relationships until transaction end.
begin;
-- FOR SHARE requires column UPDATE privilege. No row may be changed by this role.
grant update (user_id) on ad_professional.memberships to ad_version_writer;
grant update (archived_at) on ad_professional.systems to ad_version_writer;
create policy lock_membership on ad_professional.memberships for update to ad_version_writer
 using (user_id = (select auth.uid())) with check (false);
create policy lock_system on ad_professional.systems for update to ad_version_writer
 using (organization_id in (select organization_id from ad_professional.memberships
                            where user_id = (select auth.uid()))) with check (false);

create function ad_professional.lock_version_scope(p_org uuid, p_system uuid) returns boolean
 language plpgsql security invoker set search_path = '' as $$
begin
 perform 1 from ad_professional.memberships
  where organization_id = p_org and user_id = auth.uid() for share;
 if not found then
  raise exception 'System unavailable' using errcode = '42501';
 end if;
 perform 1 from ad_professional.systems
  where organization_id = p_org and id = p_system
   and archived_at is null for share;
 if not found then
  raise exception 'System unavailable' using errcode = '42501';
 end if;
 return true;
end $$;
revoke all on function ad_professional.lock_version_scope(uuid,uuid) from public;
grant execute on function ad_professional.lock_version_scope(uuid,uuid) to ad_version_writer;
alter policy append_active_system on ad_professional.assessment_versions
 with check (ad_professional.lock_version_scope(organization_id, system_id));
commit;
