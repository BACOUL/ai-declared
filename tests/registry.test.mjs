import test from "node:test";
import assert from "node:assert/strict";
import {createRegistry} from "../app/_lib/registry.mjs";
const args={documentId:"AD-TEST-0001",issuanceKey:"00000000-0000-4000-8000-000000000001",token:"a".repeat(48),organization:"Exemple",system:"Assistant",rulesetVersion:"r1",templateVersion:"p1",consent:true,pdf:Buffer.from("%PDF-example"),annex:Buffer.from("%PDF-annex"),retainUntil:"2026-12-01T00:00:00Z"};
test("register uses parameterized SQL",async()=>{const r=createRegistry({query:async(sql,params)=>{assert.match(sql,/\$11/);assert.equal(params[2],args.token);return {rows:[{document_id:args.documentId}]};}});assert.match((await r.register(args)).sha256,/^[a-f0-9]{64}$/);});
test("no consent, demo ID and bad PDF blocked before database",async()=>{const r=createRegistry({query:async()=>{assert.fail("unexpected query");}});await assert.rejects(r.register({...args,consent:false}));await assert.rejects(r.register({...args,documentId:"AD-DEMO-0001"}));await assert.rejects(r.register({...args,pdf:Buffer.from("bad")}));});
test("invalid token never queried",async()=>{const r=createRegistry({query:async()=>{assert.fail("unexpected query");}});assert.equal(await r.lookup("../"),null);});
test("failure is not reported as registered",async()=>{const r=createRegistry({query:async()=>({rows:[]})});await assert.rejects(r.register(args));});
