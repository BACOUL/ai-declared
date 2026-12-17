import assert from 'node:assert/strict';
import {accountHistory} from './account_history.mjs';

export async function checkAccountHistory(client) {
  const orgB = 'a0000000-0000-0000-0000-000000000002';
  const userA = 'b0000000-0000-0000-0000-000000000001';
  const userC = 'b0000000-0000-0000-0000-000000000003';
  const sharedId = 'c0000000-0000-0000-0000-000000000001';
  const login = async user => {
    await client.query('set local role authenticated');
    await client.query("select set_config('request.jwt.claim.sub',$1,true)", [user]);
    return accountHistory(client, 1);
  };
  await client.query('begin');
  try {
    assert.deepEqual(await accountHistory(client).systems(), []);
    const empty = await login(userC);
    assert.deepEqual(await empty.systems(), []);
    assert.deepEqual(await empty.page({organization_id: orgB, system_id: sharedId}), []);
    await client.query('reset role');
    await client.query('insert into ad_professional.memberships values ($1,$2)', [orgB,userA]);
    // Same system UUID in two organizations, and a second system in B.
    await client.query(`insert into ad_professional.systems
      (organization_id,id,display_name,archived_at) values ($1,$2,'Archive',now())`, [orgB,sharedId]);
    await client.query(`insert into ad_professional.assessment_versions
      (organization_id,system_id,version_number,ruleset_version,intake_version,document_language,reference_date)
      values ($1,$2,1,'r','i','en','2026-12-17'), ($1,$2,2,'r','i','de','2026-12-17')`, [orgB,sharedId]);
    const reader = await login(userA);
    const list = await reader.systems();
    assert.equal(list.length, 3);
    const [a, archive, b] = list;
    assert.equal(a.system_id, sharedId);
    assert.equal(archive.system_id, sharedId);
    assert.equal(archive.organization_id, orgB);
    assert.equal(archive.archived, true);
    assert.equal(b.organization_id, orgB);
    // Exact equality rejects extra fields, including internal identifiers.
    const first = {number: 2, date: '2026-12-07', language: 'EN'};
    const other = {number: 1, date: '2026-12-07', language: 'DE'};
    const latestArchive = {number: 2, date: '2026-12-17', language: 'DE'};
    await client.query("set local datestyle = 'SQL, DMY'");
    await client.query("set local time zone 'Pacific/Kiritimati'");
    assert.deepEqual(await reader.page(a), [first]);
    assert.deepEqual(await reader.page(a, true), [{number: 1, date: '2026-12-07', language: 'FR'}]);
    assert.deepEqual(await reader.page(archive, true), [latestArchive]);
    assert.deepEqual(await reader.page(archive, true), [{number: 1, date: '2026-12-17', language: 'EN'}]);
    assert.deepEqual(await reader.page(b, true), [other]);
    assert.deepEqual(await reader.page(b, true), []);
    assert.deepEqual(await reader.page(b, true), []);
    assert.deepEqual(await reader.page(b), [other]);
    assert.deepEqual(await reader.page(archive), [latestArchive]);
    await client.query('reset role');
    await client.query('delete from ad_professional.memberships where organization_id=$1 and user_id=$2',
      [orgB,userA]);
    await client.query('set local role authenticated');
    assert.deepEqual(await reader.systems(), [a]);
    assert.deepEqual(await reader.page(archive, true), []);
    assert.deepEqual(await reader.page(a), [first]);
  } finally {
    await client.query('rollback');
  }
}
