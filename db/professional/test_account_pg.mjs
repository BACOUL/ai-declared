import assert from 'node:assert/strict';
import pg from 'pg';
import {checkAccountHistory} from './test_account_history.mjs';

assert.equal(process.env.PGDATABASE, 'ad_restore_test');
assert.ok(['localhost','127.0.0.1'].includes(process.env.PGHOST));
const client = new pg.Client({statement_timeout: 12000, connectionTimeoutMillis: 5000});
await client.connect();
try {
  await checkAccountHistory(client);
  console.log('Restored account history and system selection OK');
} finally {
  await client.end();
}
