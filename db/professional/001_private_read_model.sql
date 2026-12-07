-- Professional: dedicated database only, not the public demo or checkout database.
-- Do not add this schema to the Data API before authenticated server integration and review.
begin;

create schema ad_professional;
revoke all on schema ad_professional from public, anon, authenticated, service_role;
grant usage on schema ad_professional to authenticated;

create table ad_professional.organizations (
 id uuid primary key default gen_random_uuid(),
 display_name text not null check (char_length(btrim(display_name)) between 1 and 160),
 created_at timestamptz not null default now()
);

create table ad_professional.memberships (
 organization_id uuid not null references ad_professional.organizations(id) on delete restrict,
 user_id uuid not null references auth.users(id) on delete cascade,
 primary key (organization_id, user_id)
);
create index ad_pro_memberships_by_user on ad_professional.memberships(user_id, organization_id);

create table ad_professional.systems (
 organization_id uuid not null references ad_professional.organizations(id) on delete restrict,
 id uuid not null default gen_random_uuid(),
 display_name text not null check (char_length(btrim(display_name)) between 1 and 160),
 created_at timestamptz not null default now(),
 archived_at timestamptz,
 primary key (organization_id, id),
 check (archived_at is null or archived_at >= created_at)
);

-- Append-only to the application: no authenticated create/update/delete is granted yet.
-- Keep documents, personal identity, evidence files, billing and publishing out of this migration.
create table ad_professional.assessment_versions (
 organization_id uuid not null,
 system_id uuid not null,
 version_number integer not null check (version_number > 0),
 ruleset_version text not null check (char_length(btrim(ruleset_version)) between 1 and 80),
 intake_version text not null check (char_length(btrim(intake_version)) between 1 and 80),
 document_language text not null check (document_language in ('fr', 'en', 'de')),
 reference_date date not null,
 created_at timestamptz not null default now(),
 primary key (organization_id, system_id, version_number),
 foreign key (organization_id, system_id)
  references ad_professional.systems(organization_id, id) on delete restrict
);

alter table ad_professional.organizations enable row level security;
alter table ad_professional.memberships enable row level security;
alter table ad_professional.systems enable row level security;
alter table ad_professional.assessment_versions enable row level security;
alter table ad_professional.organizations force row level security;
alter table ad_professional.memberships force row level security;
alter table ad_professional.systems force row level security;
alter table ad_professional.assessment_versions force row level security;

revoke all on all tables in schema ad_professional from public, anon, authenticated, service_role;
grant select on ad_professional.organizations, ad_professional.memberships,
 ad_professional.systems, ad_professional.assessment_versions to authenticated;

-- The membership policy is evaluated without privileged functions or user-editable metadata.
create policy read_own_memberships on ad_professional.memberships for select to authenticated
 using (user_id = (select auth.uid()));

create policy read_member_organizations on ad_professional.organizations for select to authenticated
 using (id in (select m.organization_id from ad_professional.memberships m
               where m.user_id = (select auth.uid())));

create policy read_member_systems on ad_professional.systems for select to authenticated
 using (organization_id in (select m.organization_id from ad_professional.memberships m
                            where m.user_id = (select auth.uid())));

create policy read_member_assessment_versions on ad_professional.assessment_versions for select to authenticated
 using (organization_id in (select m.organization_id from ad_professional.memberships m
                            where m.user_id = (select auth.uid())));
commit;
