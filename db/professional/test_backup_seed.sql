-- CI only. Empty clone of ad_professional_test after migration 003.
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
commit;
