import test from "node:test";
import assert from "node:assert/strict";
import {buildDraft} from "../app/_lib/document-renderer.mjs";
import {sampleAnswers,sampleIdentity} from "../scripts/sample-document.mjs";
import {readFileSync} from "node:fs";
const args={...sampleIdentity,answers:sampleAnswers,logoDataUrl:"data:image/png;base64,"+readFileSync(new URL("../public/logo.png",import.meta.url)).toString("base64")};
test("uses real assessment and logo",()=>{const d=buildDraft(args);assert.match(d.html,/data:image\/png;base64,/);assert.match(d.html,/Délai transitoire/);assert.match(d.html,/2026-12-02/);assert.equal(d.assessment.canPurchase,false);assert.equal(d.pageCount,2);assert.ok(d.annexHtml.includes('Mention à adapter'));assert.ok(!d.html.includes('Réponses déterminantes'));});
test("escapes declared text",()=>{const d=buildDraft({...args,organization:'<script>alert(1)</script>'});assert.ok(d.html.includes("&lt;script&gt;"));assert.ok(!d.html.includes("<script>"));});
test("rejects incomplete or sensitive",()=>{assert.throws(()=>buildDraft({...args,answers:{scope:"yes"}}));assert.throws(()=>buildDraft({...args,answers:{scope:"yes",system:"yes",role:"provider",prohibited:"yes"}}));});
test("rejects invalid ID and logo",()=>{assert.throws(()=>buildDraft({...args,documentId:"AD-REAL-1"}));assert.throws(()=>buildDraft({...args,logoDataUrl:"https://example.com/logo.png"}));});
test("draft clear, no false signature",()=>{const d=buildDraft(args);assert.match(d.html,/EXEMPLE NON VALABLE/);assert.match(d.html,/Vérification technique inactive/);assert.ok(!d.html.includes("signatureBase64"));});

test("measures remain declarations, distinct from applicability",()=>{const d=buildDraft(args);assert.match(d.html,/DÉCLARATION DE TRANSPARENCE IA/);assert.match(d.html,/3 mesure\(s\) à compléter ou à documenter/);assert.ok(!d.html.includes("DEMO-CAPTURE-01"));assert.match(d.annexHtml,/DEMO-CAPTURE-01/);assert.match(d.annexHtml,/Marquage lisible par machine/);assert.match(d.html,/ni score ni preuve de conformité/);assert.equal(d.assessment.rows.find(r=>r.id==="T50-2").status,"transition");});
test("rejects measures assigned to nonapplicable rules",()=>assert.throws(()=>buildDraft({...args,declaredMeasures:{"T50-3":{status:"implemented",description:"Test"}}})));
test("missing measures are not invented",()=>{const d=buildDraft({...args,declaredMeasures:{}});assert.match(d.html,/4 mesure\(s\) à compléter ou à documenter/);assert.match(d.html,/Mesure à renseigner/);});
test("measure description escapes markup",()=>{const d=buildDraft({...args,declaredMeasures:{"T50-1":{status:"implemented",description:"<script>test</script>"}}});assert.match(d.html,/&lt;script&gt;/);assert.ok(!d.html.includes("<script>"));});

test("private declarant name is confined to annex",()=>{const d=buildDraft(args);assert.ok(d.annexHtml.includes("Camille Exemple (fictif)"));assert.ok(!d.html.includes("Camille Exemple (fictif)"));assert.ok(d.html.includes("Responsable conformité"));});
test("no declaration without authority",()=>assert.throws(()=>buildDraft({...args,authorized:false})));
test("reference QR points to matching document only",()=>{
 const qrDataUrl="data:image/png;base64,iVBORw0KGgo=";
 const d=buildDraft({...args,verificationDemo:{url:"https://preview.example.org/verify?id="+args.documentId,qrDataUrl}});
 assert.match(d.html,/QR · référence du document/);
 assert.throws(()=>buildDraft({...args,verificationDemo:{url:"https://preview.example.org/verify?id=AD-DEMO-OTHER",qrDataUrl}}));
 assert.throws(()=>buildDraft({...args,verificationDemo:{url:"https://preview.example.org/verify?id="+args.documentId+"&ref=private",qrDataUrl}}));
});

test("credible declaration contains undertaking and optional company ID without exposing signatory",()=>{const d=buildDraft({...args,companyId:"DEMO-ENTREPRISE-001"});assert.match(d.html,/DEMO-ENTREPRISE-001/);assert.match(d.html,/Déclaration de l’organisation/);assert.match(d.html,/Engagement et réexamen/);assert.match(d.html,/Signature numérique non active/);assert.match(d.annexHtml,/Pilote à désigner/);assert.ok(!d.html.includes("Camille Exemple (fictif)"));});

test("compact sample keeps four annex pages, declarations and evidence private",()=>{const d=buildDraft(args);assert.equal(d.pageCount,2);assert.equal(d.annexPageCount,4);assert.match(d.html,/ad-pdf-0.8/);assert.match(d.html,/Rôle d’AI-Declared/);assert.match(d.annexHtml,/Justificatifs et responsabilité/i);assert.match(d.annexHtml,/Camille Exemple/);assert.match(d.annexHtml,/Tests|tests/);});

test("document copy covers every evidence point and measure state in FR/EN/DE",async()=>{
 const {documentCopyLabel}=await import("../app/_lib/document-copy.mjs");
 const {GUIDANCE}=await import("../app/_lib/evidence-guidance.mjs");
 const {MEASURE_STATES}=await import("../app/_lib/measures.mjs");
 for(const phrase of [...Object.values(GUIDANCE).flat(),...Object.values(MEASURE_STATES)]){
  assert.equal(documentCopyLabel(phrase,"fr"),phrase);
  for(const lang of ["en","de"])assert.ok(documentCopyLabel(phrase,lang),phrase+" absent en "+lang);
 }
 assert.throws(()=>documentCopyLabel("Prévue","es"),/Unsupported document locale/);
});

test("document view projects localized rows without changing decisions or declared material",async()=>{
 const {projectDocumentView}=await import("../app/_lib/document-view-model.mjs");
 const {validateMeasures}=await import("../app/_lib/measures.mjs");
 const d=buildDraft(args);
 const measures=validateMeasures(d.assessment,args.declaredMeasures);
 const assessment=structuredClone(d.assessment), answers=structuredClone(args.answers), snapshot=structuredClone(measures);
 const fr=projectDocumentView({assessment,answers,measures});
 for(const [locale,role,marking,state,urlLang] of [
  ["en","Provider","Machine-readable marking","Planned","EN"],
  ["de","Anbieter","Maschinenlesbare Kennzeichnung","Geplant","DE"],
 ]){
  const view=projectDocumentView({assessment,answers,measures,locale});
  assert.equal(view.roleLabel,role);
  const french=fr.rows.find(r=>r.id==="T50-2"), translated=view.rows.find(r=>r.id==="T50-2");
  assert.equal(translated.title,marking);
  assert.equal(translated.measureLabel,state);
  assert.notEqual(translated.reason,french.reason);
  assert.notEqual(translated.evidencePoints[0],french.evidencePoints[0]);
  assert.deepEqual(view.rows.map(r=>[r.id,r.article,r.status,r.due,r.implementation]),fr.rows.map(r=>[r.id,r.article,r.status,r.due,r.implementation]));
  assert.deepEqual(view.responseLabels.map(q=>q.id),fr.responseLabels.map(q=>q.id));
  assert.notEqual(view.responseLabels[0].label,fr.responseLabels[0].label);
  assert.ok(view.sourceUrls.some(url=>new URL(url).pathname.startsWith("/legal-content/"+urlLang+"/")));
  assert.ok(view.sourceUrls.some(url=>new URL(url).pathname.startsWith("/en/faqs/transparency")));
  assert.ok(view.sourceUrls.some(url=>new URL(url).pathname.startsWith("/fr/faqs/code-practice")));
  assert.equal(JSON.stringify(view).includes(args.declarant),false);
  assert.equal(JSON.stringify(view).includes(args.declaredMeasures["T50-1"].description),false);
 }
 assert.deepEqual(assessment,d.assessment);
 assert.deepEqual(answers,args.answers);
 assert.deepEqual({...measures},snapshot);
 assert.throws(()=>projectDocumentView({assessment,answers,measures,locale:"es"}),/Unsupported document locale/);
});

test("fictitious register shares the dossier reference, decisions and measures in all languages",async()=>{
 const {buildDemoRegistryCsv}=await import("../app/_lib/registry-export.mjs");
 const d=buildDraft(args);
 const input={assessment:d.assessment,answers:args.answers,declaredMeasures:args.declaredMeasures,documentId:args.documentId};
 for(const [locale,warning,heading] of [["fr","EXEMPLE NON VALABLE","Référence du dossier"],["en","INVALID SAMPLE","Report reference"],["de","UNGÜLTIGES MUSTER","Dokumentreferenz"]]){
  const csv=buildDemoRegistryCsv({...input,locale});
  assert.equal(csv.charCodeAt(0),0xFEFF);
  const rows=csv.trim().split("\r\n");
  assert.ok(rows[0].includes(heading));
  const eligible=d.assessment.rows.filter(r=>["applicable","transition"].includes(r.status));
  assert.equal(rows.length,eligible.length+1);
  eligible.forEach((r,i)=>{
   assert.ok(rows[i+1].startsWith(`"${warning}";"${args.documentId}";"${d.assessment.evaluationDate}";"${d.assessment.version}";"${r.id}"`));
   if(r.due)assert.ok(rows[i+1].includes(r.due));
  });
  assert.ok(csv.includes("DEMO-CAPTURE-01"));
  assert.ok(!csv.includes(args.declarant));
  assert.ok(!csv.includes(args.companyId));
 }
 assert.throws(()=>buildDemoRegistryCsv({...input,documentId:"AD-REAL-01",locale:"fr"}));
 assert.throws(()=>buildDemoRegistryCsv({...input,locale:"it"}));
 assert.throws(()=>buildDemoRegistryCsv({...input,assessment:{...d.assessment,orientation:{kind:"review"}},locale:"fr"}));
});

test("register preserves separators and quotes but neutralizes table formula cells",async()=>{
 const {buildDemoRegistryCsv}=await import("../app/_lib/registry-export.mjs");
 const d=buildDraft(args);
 for(const prefix of ["=", "+", "-", "@", "＝"]){
  const cell=prefix+' valeur; "exemple"';
  const csv=buildDemoRegistryCsv({assessment:d.assessment,answers:args.answers,documentId:args.documentId,locale:"fr",
   declaredMeasures:{"T50-1":{status:"planned",description:cell,evidenceRef:prefix+"ref"}}});
  assert.ok(csv.includes(`"'${prefix} valeur; ""exemple""";"'${prefix}ref"`));
 }
});

test("fictitious transparency HTML uses only the allowed projection with no private input",async()=>{
 const {buildDemoTransparencyHtml}=await import("../app/_lib/transparency-export.mjs");
 const d=buildDraft(args);
 const input={assessment:d.assessment,documentId:args.documentId};
 for(const [locale,warning,shown,hidden] of [
  ["fr","NE PAS PUBLIER","Vous échangez","Ce texte a été généré"],
  ["en","DO NOT PUBLISH","You are interacting","This text has been generated"],
  ["de","NICHT VERÖFFENTLICHEN","Sie interagieren","Dieser Text wurde"],
 ]){
   const html=buildDemoTransparencyHtml({...input,locale,identity:args,answers:args.answers});
   assert.ok(html.includes('<html lang="'+locale+'"'));
   assert.ok(html.includes(warning));
   assert.ok(html.includes(args.documentId));
   assert.ok(html.includes(shown));
   assert.ok(!html.includes(hidden));
   assert.ok(!html.includes(args.declarant) && !html.includes(args.organization) && !html.includes("DEMO-CAPTURE-01"));
   assert.match(html,/default-src 'none'/);
   assert.doesNotMatch(html,/<script|<iframe|<form|<img|javascript:/i);
   assert.ok(html.includes("https://eur-lex.europa.eu/legal-content/"+locale.toUpperCase()+"/"));
 }
 assert.throws(()=>buildDemoTransparencyHtml({...input,documentId:"AD-REAL-01",locale:"fr"}));
 assert.throws(()=>buildDemoTransparencyHtml({...input,locale:"es"}));
 assert.throws(()=>buildDemoTransparencyHtml({...input,assessment:{...d.assessment,orientation:{kind:"review"}},locale:"fr"}));
});

test("transparency HTML suppresses a notice when the associated rule is not applicable",async()=>{
 const {buildDemoTransparencyHtml}=await import("../app/_lib/transparency-export.mjs");
 const d=buildDraft({...args,answers:{...args.answers,obvious:"yes"},declaredMeasures:{}});
 const html=buildDemoTransparencyHtml({assessment:d.assessment,documentId:args.documentId,locale:"fr"});
 assert.doesNotMatch(html,/Vous échangez avec un assistant/);
 assert.match(html,/ne dispense pas/);
});

test("localized templates keep the same decisions and declared facts private",()=>{
 const fr=buildDraft(args);
 for(const [locale,heading,appendix,warning,verification,authority] of [
  ["en","AI TRANSPARENCY DECLARATION","ANNEX","INVALID SAMPLE","Digital signature inactive","Self-reported confirmation"],
  ["de","KI-TRANSPARENZERKLÄRUNG","ANHANG","UNGÜLTIGES MUSTER","Digitale Signatur inaktiv","Bestätigung der Eigenangaben"],
 ]){
  const d=buildDraft({...args,locale});
  assert.deepEqual(d.assessment,fr.assessment);
  assert.equal(d.pageCount,2);
  assert.equal(d.annexPageCount,4);
  for(const html of [d.html,d.annexHtml]){
   assert.ok(html.includes('<html lang="'+locale+'">'));
   assert.ok(html.includes(warning));
   assert.ok(html.includes(args.documentId));
   assert.match(html,/default-src 'none'/);
   assert.doesNotMatch(html,/EXEMPLE NON VALABLE|Spécimen non valable|Réponses déterminantes|Identification déclarative|Déclaration de transparence IA|Exemple fictif, non délivré|Habilitation et exactitude|Indiquer le chapitre signé|Renseigner la finalité/);
   assert.ok(html.includes("[EN]"));
   assert.ok(html.includes("[FR]"));
  }
  assert.ok(d.html.includes(heading));
  assert.ok(d.html.includes(verification));
  assert.ok(d.html.includes(args.organization));
  assert.ok(!d.html.includes(args.declarant) && !d.html.includes("DEMO-CAPTURE-01"));
  assert.ok(d.annexHtml.includes(appendix));
  assert.ok(d.annexHtml.includes(authority));
  assert.ok(d.annexHtml.includes(args.declarant));
  assert.ok(d.annexHtml.includes("DEMO-CAPTURE-01"));
  const verified=buildDraft({...args,locale,verificationDemo:{
   url:"https://preview.example.org/verify?id="+args.documentId,qrDataUrl:"data:image/png;base64,iVBORw0KGgo=",
  }});
  assert.match(verified.html,/class="demo-qr"/);
  assert.doesNotMatch(verified.html,/QR de démonstration|QR de référence documentaire/);
  const escaped=buildDraft({...args,locale,organization:"<em>fictif</em>"});
  assert.ok(escaped.html.includes("&lt;em&gt;fictif&lt;/em&gt;"));
 }
 assert.throws(()=>buildDraft({...args,locale:"es"}),/Unsupported document locale/);
});
