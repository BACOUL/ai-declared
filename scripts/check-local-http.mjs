import assert from "node:assert/strict";
import {spawn,execFileSync} from "node:child_process";
import {setTimeout as delay} from "node:timers/promises";
import {sampleAnswers,sampleIdentity} from "./sample-document.mjs";
import {IDENTITY_FIELDS} from "../app/_lib/identity.mjs";
import {digestPdf} from "../app/_lib/verification.mjs";
const origin="http://localhost:3000";
const identity=Object.fromEntries([...IDENTITY_FIELDS.map(f=>[f.key,sampleIdentity[f.key]]),["authorized",true],["confirmed",true]]);
const input={identity,answers:sampleAnswers,declaredMeasures:sampleIdentity.declaredMeasures};
const headers={"content-type":"application/json",origin};
async function run(mode,check){
 const child=spawn(process.execPath,["node_modules/next/dist/bin/next",mode,...(mode==="dev"?["--webpack"]:[]),"--hostname","127.0.0.1","--port","3000"],{env:{...process.env,AI_DECLARED_LOCAL_DEMO:"1"},stdio:"inherit"});
 try{
  let ready=false;
  for(let i=0;i<60;i++){if(child.exitCode!==null)throw Error("Next arrêté");try{const r=await fetch(origin+"/fr/diagnostic",{signal:AbortSignal.timeout(5000)});if(r.ok){ready=true;break;}}catch{}await delay(1000);}
  assert.ok(ready,"Next disponible");
  await check();
 }finally{child.kill("SIGTERM");await Promise.race([new Promise(resolve=>child.once("exit",resolve)),delay(10000)]);if(child.exitCode===null&&child.signalCode===null)child.kill("SIGKILL");}
}
function issue(body=input,extra={}){return fetch(origin+"/api/demo/issue",{method:"POST",headers:{...headers,...extra},body:JSON.stringify(body),signal:AbortSignal.timeout(120000)});}
await run("start",async()=>{
 const pages=["/","/fr","/fr/product","/fr/reglementation","/fr/methodologie","/fr/compliance","/fr/pricing","/fr/faq","/fr/about","/fr/contact","/fr/legal","/fr/privacy","/fr/cookies","/fr/data-processing","/fr/terms","/fr/diagnostic","/verification","/verify"];
 for(const path of pages){const response=await fetch(origin+path);assert.equal(response.status,200,"Page "+path);const html=await response.text();assert.ok(html.includes("AI-Declared")||html.includes("AI Declared"),"Marque "+path);assert.match(html,/<meta name="robots" content="noindex, nofollow"/,"Indexation bloquée "+path);}
 const specimen=await fetch(origin+"/api/demo/sample");assert.equal(specimen.status,200);assert.match(specimen.headers.get("content-type")||"",/text\/html/);const specimenHtml=await specimen.text();assert.match(specimenHtml,/DÉCLARATION DE TRANSPARENCE IA/);assert.match(specimenHtml,/EXEMPLE NON VALABLE/);assert.ok(specimenHtml.includes("AD-DEMO-2026-001"));
 for(const name of ["dossier-exemple.pdf","annexe-exemple.pdf"]){const pdf=await fetch(origin+"/specimens/"+name);assert.equal(pdf.status,200);assert.match(pdf.headers.get("content-type")||"",/application\/pdf/);assert.equal(Buffer.from(await pdf.arrayBuffer()).subarray(0,5).toString(),"%PDF-");}
 const img=await fetch(origin+"/specimens/declaration-preview.webp");assert.equal(img.status,200);assert.match(img.headers.get("content-type")||"",/image\/webp/);
 assert.equal((await fetch(origin+"/fr/page-qui-n-existe-pas")).status,404);
 console.log("18 pages, spécimen actuel, non-indexation et page 404 : OK");

 assert.deepEqual(await (await fetch(origin+"/api/demo/issue")).json(),{enabled:false,mode:"disabled"});
 assert.equal((await issue()).status,503,"Production : génération interdite, même avec activation locale");
 assert.equal((await fetch(origin+"/api/verification?ref="+"a".repeat(48))).status,503);
 console.log("Verrouillage production : OK");
});
await run("dev",async()=>{
 assert.deepEqual(await (await fetch(origin+"/api/demo/issue")).json(),{enabled:true,mode:"local"});
 assert.equal((await issue(input,{origin:"https://example.invalid"})).status,403);
 assert.equal((await issue({...input,identity:{...identity,confirmed:false}})).status,422);
 assert.equal((await issue({...input,identity:{...identity,organization:"Entreprise réelle"}})).status,422);
 assert.equal((await issue({...input,locale:"es"})).status,422);
 const r=await issue();
 assert.equal(r.status,200,await r.clone().text().then(t=>r.ok?"":t));
 assert.equal(r.headers.get("cache-control"),"no-store");
 const out=await r.json();
 assert.equal(out.locale,"fr");
 assert.match(out.documentId,/^AD-DEMO-/);
 assert.match(out.token,/^[a-f0-9]{48}$/);
 const pdf=Buffer.from(out.pdf,"base64"),annex=Buffer.from(out.annex,"base64");
 assert.ok(pdf.length>10000);assert.ok(annex.length>10000);
 assert.equal(annex.subarray(0,5).toString(),"%PDF-");
 const csv=Buffer.from(out.registryCsv,"base64").toString("utf8"),html=Buffer.from(out.transparencyHtml,"base64").toString("utf8");
 assert.ok(csv.includes(out.documentId));assert.ok(html.includes(out.documentId));
 assert.match(csv,/EXEMPLE NON VALABLE/);assert.match(html,/NE PAS PUBLIER/);
 assert.ok(!csv.includes(out.token)&&!html.includes(out.token));
 assert.ok(!csv.includes(identity.declarant)&&!html.includes(identity.declarant));
 const publicQr=new URL(out.qrUrl);assert.equal(publicQr.origin,origin);assert.equal(publicQr.pathname,"/verify");assert.equal(publicQr.searchParams.get("id"),out.documentId);assert.equal(publicQr.searchParams.size,1);
 const guide=await fetch(publicQr);assert.equal(guide.status,200);assert.match(await guide.text(),/Le QR code ne prouve pas/);
 const qr=new URL(out.verificationUrl);
 assert.equal(qr.origin,origin);assert.equal(qr.searchParams.get("ref"),out.token);
 const v=await fetch(origin+"/api/verification?ref="+out.token);
 assert.equal(v.status,200);
 const rec=await v.json();
 assert.equal(rec.documentId,out.documentId);
 assert.equal(rec.sha256,digestPdf(pdf));
 assert.equal(rec.status,"demo");assert.ok(!("declarant" in rec));assert.ok(!("pdf" in rec));assert.ok(!("annex" in rec));assert.ok(!("registryCsv" in rec));assert.ok(!("transparencyHtml" in rec));
 assert.equal((await fetch(origin+"/api/verification?ref="+"a".repeat(48))).status,404);
 assert.equal((await fetch(origin+"/api/verification?ref=../")).status,404);
 const german=await issue({...input,locale:"de"});
 assert.equal(german.status,200,await german.clone().text().then(t=>german.ok?"":t));
 const localized=await german.json();
 assert.equal(localized.locale,"de");
 const localizedPdf=Buffer.from(localized.pdf,"base64"),localizedAnnex=Buffer.from(localized.annex,"base64");
 const extract=bytes=>execFileSync("pdftotext",["-layout","-","-"],{input:bytes,encoding:"utf8"});
 const content=extract(localizedPdf),privateContent=extract(localizedAnnex);
 assert.ok(content.includes("KI-TRANSPARENZERKLÄRUNG"));
 assert.ok(privateContent.includes("ANHANG"));
 for(const part of [content,privateContent,Buffer.from(localized.registryCsv,"base64").toString("utf8"),Buffer.from(localized.transparencyHtml,"base64").toString("utf8")]){
  assert.ok(part.includes(localized.documentId));
 }
 assert.ok(!content.includes("Camille Exemple"));
 assert.ok(privateContent.includes("Camille Exemple"));
 const localVerification=await (await fetch(origin+"/api/verification?ref="+localized.token)).json();
 assert.equal(localVerification.sha256,digestPdf(localizedPdf));
 assert.ok(!Object.hasOwn(localVerification,"locale"));
 console.log("Délivrance HTTP locale, PDF/annexe/CSV/HTML, référence, SHA-256 et confidentialité : OK");
});
