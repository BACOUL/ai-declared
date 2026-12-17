// Fresh disposable test cluster only. Run after the SQL fixtures.
import assert from 'node:assert/strict';
import {setTimeout as delay} from 'node:timers/promises';
import {randomUUID} from 'node:crypto';
import pg from 'pg';

assert.equal(process.env.PGDATABASE, 'ad_professional_test');
assert.ok(['localhost','127.0.0.1'].includes(process.env.PGHOST));
const [a,b,observer] = Array.from({length:3}, () => new pg.Client({
  statement_timeout: 12000, connectionTimeoutMillis: 5000
}));
const user = randomUUID(), org = randomUUID(), system = randomUUID();
const append = (c,n,lang) => c.query(
  "select ad_professional.append_version($1,$2,$3,'rules','intake',$4,'2026-12-15') as n",
  [org,system,n,lang]);
async function writer(c) {
  await c.query('begin isolation level read committed');
  await c.query('set local role ad_version_writer');
  await c.query("select set_config('request.jwt.claim.sub',$1,true)",[user]);
}

// Observe actual lock contention before allowing the first transaction to finish.
async function race(first,second,expectedCode) {
  await a.query('begin');
  await first();
  await writer(b);
  const pending = second().then(() => 'accepted', e => e.code);
  const deadline = Date.now()+6000;
  while (!(await observer.query(
    'select $1::int = any(pg_blocking_pids($2)) as blocked',
    [a.processID,b.processID])).rows[0].blocked) {
    assert.ok(Date.now()<deadline, 'Second transaction never waited for the first');
    await delay(20);
  }
  await a.query('commit');
  assert.equal(await pending,expectedCode);
  await b.query('rollback');
}

try {
  for (const c of [a,b,observer]) await c.connect();
  await observer.query('insert into auth.users values ($1)',[user]);
  await observer.query("insert into ad_professional.organizations(id,display_name) values ($1,'Test')",[org]);
  await observer.query('insert into ad_professional.memberships values ($1,$2)',[org,user]);
  await observer.query("insert into ad_professional.systems(organization_id,id,display_name) values ($1,$2,'Test')",[org,system]);
  for (const sql of ['update ad_professional.systems set archived_at=now()',
                     'update ad_professional.memberships set user_id=user_id']) {
    await writer(b);
    await assert.rejects(b.query(sql),{code:'42501'});
    await b.query('rollback');
  }
  await race(async () => {
    await a.query('set local role ad_version_writer');
    await a.query("select set_config('request.jwt.claim.sub',$1,true)",[user]);
    assert.equal((await append(a,0,'fr')).rows[0].n,1);
  }, () => append(b,0,'en'), '40001');
  await race(() => a.query('update ad_professional.systems set archived_at=now() where organization_id=$1',[org]),
             () => append(b,1,'de'), '42501');
  await observer.query('update ad_professional.systems set archived_at=null where organization_id=$1',[org]);
  await race(() => a.query('delete from ad_professional.memberships where organization_id=$1',[org]),
             () => append(b,1,'en'), '42501');
  const history = await observer.query(
    'select version_number,document_language from ad_professional.assessment_versions where organization_id=$1',[org]);
  assert.deepEqual(history.rows,[{version_number:1,document_language:'fr'}]);
  console.log('Concurrent writes, archive, revocation and unchanged history OK');
} finally {
  await Promise.all([a,b,observer].map(c=>c.end()));
}
