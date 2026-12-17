import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {createRequire} from "node:module";
import {mkdir,readFile} from "node:fs/promises";
import {join} from "node:path";
import {buildDraft} from "../app/_lib/document-renderer.mjs";
import {sampleAnswers,sampleIdentity} from "./sample-document.mjs";

const {chromium}=createRequire(import.meta.url)(process.env.AD_BROWSER_MODULE);
const logoDataUrl="data:image/png;base64,"+(await readFile(new URL("../public/logo.png",import.meta.url))).toString("base64");
const dir=process.argv[2]??"artifacts/browser/document-pdfs";
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true});
try {
 const page=await browser.newPage();
 for(const [locale,warning,heading] of [
  ["fr","EXEMPLE NON VALABLE","DÉCLARATION DE TRANSPARENCE IA"],
  ["en","INVALID SAMPLE","AI TRANSPARENCY DECLARATION"],
  ["de","UNGÜLTIGES MUSTER","KI-TRANSPARENZERKLÄRUNG"],
 ]){
  for(const [variant,issuedDate] of [["transition","2026-11-28"],["after","2026-12-03"]]){
   const draft=buildDraft({...sampleIdentity,answers:sampleAnswers,logoDataUrl,locale,issuedDate});
   for(const [kind,html,expectedPages] of [["declaration",draft.html,2],["annex",draft.annexHtml,4]]){
    const path=join(dir,`${locale}-${variant}-${kind}.pdf`);
    await page.setContent(html);
    await page.evaluate(()=>document.fonts.ready);
    await page.pdf({path,preferCSSPageSize:true,printBackground:true});
    const info=execFileSync("pdfinfo",[path],{encoding:"utf8"});
    assert.equal(Number(info.match(/^Pages:\s+(\d+)/m)?.[1]),expectedPages,path+" pages");
    assert.match(info,/Page size:.*\(A4\)/,path);
    for(let i=1;i<=expectedPages;i++){
     const text=execFileSync("pdftotext",["-layout","-f",String(i),"-l",String(i),path,"-"],{encoding:"utf8"});
     const pageLabel=locale==="de"?"Seite":"Page";
     assert.ok(text.includes(`${pageLabel} ${i} / ${expectedPages}`),path+" footer "+i);
     assert.ok(text.includes(warning)||text.toLowerCase().includes(warning.toLowerCase()),path+" warning "+i);
     if(kind==="declaration")assert.ok(!text.includes("Camille Exemple")&&!text.includes("DEMO-CAPTURE-01"),path+" private data");
     if(kind==="declaration"&&i===1)assert.ok(text.includes(heading),path+" title");
     if(kind==="annex"&&i===expectedPages)assert.ok(text.includes("Camille Exemple"),path+" private annex");
     if(i===1||kind==="annex")assert.ok(text.includes(sampleIdentity.documentId),path+" reference "+i);
    }
   }
   console.log(`${locale} / ${variant}: PDF A4 2 + 4, pagination et confidentialité contrôlées`);
  }
 }
} finally {await browser.close();}
