import test from "node:test";
import assert from "node:assert/strict";
import {createDemoRegistry} from "../app/_lib/demo-registry.mjs";
const record={token:"a".repeat(48),documentId:"AD-DEMO-1",issuedDate:"2026-11-29",organization:"Organisation fictive",system:"Assistant",sha256:"b".repeat(64),status:"demo",schemaVersion:1};
test("consent and fictional identity enforced before writes",async()=>{
 const r=createDemoRegistry({query:async()=>assert.fail("Unexpected SQL")});
 await assert.rejects(r.store(record));
 await assert.rejects(r.store({...record,organization:"Entreprise"},{consent:true}));
 await assert.rejects(r.store({...record,documentId:"AD-LIVE-1"},{consent:true}));
 assert.equal(await r.lookup("../"),null);
});
test("parameterized write only sends allowed metadata",async()=>{
 const r=createDemoRegistry({query:async(sql,params)=>{
  assert.match(sql,/ad_demo\.store_record\(\$1/);
  assert.deepEqual(params,[record.token,record.documentId,record.issuedDate,record.organization,record.system,record.sha256,true]);
  return {rows:[{document_id:record.documentId}]};
 }});
 await r.store({...record,answers:{secret:"not sent"},pdf:"not sent"},{consent:true});
});
test("verification projects only allowed fields",async()=>{
 const r=createDemoRegistry({query:async(sql,params)=>{
  assert.match(sql,/ad_demo\.lookup_record\(\$1\)/);assert.deepEqual(params,[record.token]);
  return {rows:[{document_id:record.documentId,issued_date:record.issuedDate,organization:record.organization,system_name:record.system,sha256:record.sha256,status:"demo",pdf:"ignored"}]};
 }});
 const {token,schemaVersion,...expected}=record;
 assert.deepEqual(await r.lookup(token),expected);
});
test("database failure is not successful issuance",async()=>{
 const r=createDemoRegistry({query:async()=>({rows:[]})});
 await assert.rejects(r.store(record,{consent:true}));
 assert.equal(await r.lookup(record.token),null);
});
