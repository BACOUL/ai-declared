import test from "node:test";
import assert from "node:assert/strict";
import {issueDemo} from "../app/_lib/demo-issuance.mjs";
import {digestPdf} from "../app/_lib/verification.mjs";
import {sampleAnswers,sampleIdentity} from "../scripts/sample-document.mjs";
import {IDENTITY_FIELDS} from "../app/_lib/identity.mjs";
const identity=Object.fromEntries([...IDENTITY_FIELDS.map(f=>[f.key,sampleIdentity[f.key]]),["authorized",true],["confirmed",true]]);
const input={identity,answers:sampleAnswers,declaredMeasures:sampleIdentity.declaredMeasures};
const fakePdf=()=>Buffer.concat([Buffer.from("%PDF-1.7\n"),Buffer.alloc(10000,65)]);
function setup(){
 const calls=[],records=[];
 const adapters={origin:"https://preview.example.org",now:new Date("2026-11-29T12:00:00Z"),
  logoDataUrl:"data:image/png;base64,iVBORw0KGgo=",
  makeQr:async url=>{calls.push(url);return "data:image/png;base64,iVBORw0KGgo=";},
  render:async ({name,html,expectedPages})=>{calls.push(name);assert.match(html,/EXEMPLE NON VALABLE/);return {pdf:fakePdf(),pages:expectedPages};},
  store:async record=>{calls.push("store");records.push(record);}
 };
 return {adapters,calls,records};
}
test("portable orchestration links HTTPS QR, PDF and registry without private inputs",async()=>{
 const {adapters,calls,records}=setup();const r=await issueDemo(input,adapters);
 assert.match(r.verificationUrl,/^https:\/\/preview\.example\.org\/verification\?ref=[a-f0-9]{48}$/);
 assert.equal(r.qrUrl,"https://preview.example.org/verify?id="+r.documentId);
 assert.deepEqual(calls,[r.qrUrl,"declaration","annexe","store"]);
 assert.equal(records[0].token,r.token);assert.equal(records[0].sha256,digestPdf(Buffer.from(r.pdf,"base64")));
 assert.equal(records[0].status,"demo");
 assert.deepEqual(Object.keys(records[0]).sort(),["token","documentId","issuedDate","organization","system","sha256","status","schemaVersion"].sort());
});
test("no adapter invoked for real-looking identity or invalid origin",async()=>{
 const {adapters,calls}=setup();
 await assert.rejects(issueDemo({...input,identity:{...identity,organization:"Entreprise réelle"}},adapters));
 await assert.rejects(issueDemo(input,{...adapters,origin:"http://preview.example.org"}));
 assert.deepEqual(calls,[]);
});
test("bad pagination or invalid PDF blocks registry",async()=>{
 const {adapters,records}=setup();
 await assert.rejects(issueDemo(input,{...adapters,render:async()=>({pdf:fakePdf(),pages:99})}));
 await assert.rejects(issueDemo(input,{...adapters,render:async({expectedPages})=>({pdf:Buffer.alloc(10001),pages:expectedPages})}));
 assert.deepEqual(records,[]);
});
test("annex failure and storage failure never return documents",async()=>{
 const {adapters,records}=setup();
 await assert.rejects(issueDemo(input,{...adapters,render:async({name,expectedPages})=>{if(name==="annexe")throw Error("render failed");return {pdf:fakePdf(),pages:expectedPages};}}));
 assert.deepEqual(records,[]);
 await assert.rejects(issueDemo(input,{...adapters,store:async()=>{throw Error("storage failed");}}));
});
test("invalid answers are rejected before QR creation",async()=>{
 const {adapters,calls}=setup();await assert.rejects(issueDemo({...input,answers:{}},adapters));assert.deepEqual(calls,[]);
});

test("one issuance returns four files for the exact same fictitious snapshot",async()=>{
 const {adapters,records}=setup();const pending=structuredClone(input);
 const annexInputs=[];
 const r=await issueDemo(pending,{...adapters,
   makeQr:async url=>{
    pending.answers.scope="no";
    pending.identity.declarant="MODIFIED AFTER SNAPSHOT";
    pending.declaredMeasures["T50-1"].description="MODIFIED AFTER SNAPSHOT";
    return adapters.makeQr(url);
   },
   render:async args=>{
    assert.ok(!args.html.includes("MODIFIED AFTER SNAPSHOT"));
    assert.match(args.html,/AD-DEMO-[A-Z0-9]+/);
    annexInputs.push(args.html);
    return adapters.render(args);
   }
 });
 const csv=Buffer.from(r.registryCsv,"base64").toString("utf8");
 const html=Buffer.from(r.transparencyHtml,"base64").toString("utf8");
 for(const data of [...annexInputs,csv,html]){
  assert.ok(data.includes(r.documentId));
  assert.ok(data.includes("2026-11-29"));
  assert.ok(!data.includes("MODIFIED AFTER SNAPSHOT"));
 }
 assert.match(csv,/EXEMPLE NON VALABLE/);
 assert.match(html,/NE PAS PUBLIER/);
 assert.match(csv,/DEMO-CAPTURE-01/);
 assert.ok(!html.includes("DEMO-CAPTURE-01"));
 for(const exported of [csv,html]){
  assert.ok(!exported.includes(r.token));
  assert.ok(!exported.includes(input.identity.declarant));
 }
 assert.equal(records.length,1);
 for(const key of ["pdf","annex","registryCsv","transparencyHtml"])assert.ok(!Object.hasOwn(records[0],key));
});

test("language is fixed for all four documents and never expands the registry record",async()=>{
 for(const [locale,warning,htmlWarning] of [
  ["en","INVALID SAMPLE","DO NOT PUBLISH"],["de","UNGÜLTIGES MUSTER","NICHT VERÖFFENTLICHEN"],
 ]){
  const {adapters,records}=setup();
  const pending={...input,locale};
  const pages=[];
  const result=await issueDemo(pending,{...adapters,
   makeQr:async url=>{pending.locale="fr";return adapters.makeQr(url);},
   render:async({html,expectedPages})=>{pages.push(html);return {pdf:fakePdf(),pages:expectedPages};},
  });
  assert.equal(result.locale,locale);
  assert.equal(pages.length,2);
  for(const html of pages){
   assert.ok(html.includes('<html lang="'+locale+'">'));
   assert.ok(html.includes(warning));
   assert.ok(html.includes(result.documentId));
  }
  const csv=Buffer.from(result.registryCsv,"base64").toString("utf8");
  const html=Buffer.from(result.transparencyHtml,"base64").toString("utf8");
  assert.ok(csv.includes(warning)&&csv.includes(result.documentId));
  assert.ok(html.includes(htmlWarning)&&html.includes(result.documentId));
  assert.ok(!Object.hasOwn(records[0],"locale"));
 }
 const {adapters,calls}=setup();
 for(const locale of ["es","FR",null,[]])await assert.rejects(issueDemo({...input,locale},adapters),/Langue des documents/);
 assert.deepEqual(calls,[]);
});
