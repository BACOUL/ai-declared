import test from "node:test";
import assert from "node:assert/strict";
import {once} from "node:events";
import {createWorker} from "../worker/demo-worker.mjs";
import {createPsqlClient,reserveRender} from "../worker/database.mjs";
import {renderFixture} from "../worker/render.mjs";
import {createDemoRegistry} from "../app/_lib/demo-registry.mjs";
import {digestPdf} from "../app/_lib/verification.mjs";
test("worker end-to-end: access, fixed scenario, real PDFs, PostgreSQL and lookup",async()=>{
 const client=createPsqlClient(),registry=createDemoRegistry(client),secret="test-only-secret-"+"x".repeat(32);
 const worker=createWorker({secret,origin:"https://preview.example.org",registry,reserve:()=>reserveRender(client),render:renderFixture});
 worker.listen(0,"127.0.0.1");await once(worker,"listening");
 const base="http://127.0.0.1:"+worker.address().port;
 const post=(path,input,auth=secret)=>fetch(base+path,{method:"POST",headers:{"content-type":"application/json",authorization:"Bearer "+auth},body:JSON.stringify(input)});
 try{
  assert.equal((await fetch(base+"/health")).status,200);
  assert.equal((await post("/issue",{},"wrong")).status,401);
  assert.equal((await post("/issue",{scenario:"assistant-web",consent:false})).status,400);
  assert.equal((await post("/issue",{scenario:"assistant-web",consent:true,identity:"real data"})).status,400);
  const response=await post("/issue",{scenario:"assistant-web",consent:true});assert.equal(response.status,200,await response.clone().text().then(t=>response.ok?"":t));
  const result=await response.json();assert.match(result.documentId,/^AD-DEMO-/);assert.match(result.verificationUrl,/^https:\/\/preview\.example\.org\/verification\?ref=/);
  const pdf=Buffer.from(result.pdf,"base64"),annex=Buffer.from(result.annex,"base64");assert.ok(pdf.length>10000);assert.ok(annex.length>10000);digestPdf(annex);
  const csv=Buffer.from(result.registryCsv,"base64").toString("utf8"),html=Buffer.from(result.transparencyHtml,"base64").toString("utf8");
  assert.ok(csv.includes(result.documentId)&&html.includes(result.documentId));
  assert.match(csv,/EXEMPLE NON VALABLE/);assert.match(html,/NE PAS PUBLIER/);
  assert.ok(!csv.includes(result.token)&&!html.includes(result.token));
  assert.equal((await post("/lookup",{ref:result.token},"wrong")).status,401);
  const found=await post("/lookup",{ref:result.token});assert.equal(found.status,200);const record=await found.json();assert.equal(record.sha256,digestPdf(pdf));assert.equal(record.documentId,result.documentId);assert.equal(record.status,"demo");assert.ok(!("declarant" in record)&&!("pdf" in record)&&!("token" in record)&&!("registryCsv" in record)&&!("transparencyHtml" in record));
  assert.equal((await post("/lookup",{ref:"0".repeat(48)})).status,404);
  for(let i=1;i<10;i++)assert.equal(await reserveRender(client),true);
  assert.equal(await reserveRender(client),false);
  assert.equal((await post("/issue",{scenario:"assistant-web",consent:true})).status,429);
 }finally{worker.closeAllConnections();await new Promise(resolve=>worker.close(resolve));}
});
