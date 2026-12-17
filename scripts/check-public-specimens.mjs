import {readFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import {buildDraft,PDF_TEMPLATE_VERSION} from "../app/_lib/document-renderer.mjs";
import {sampleAnswers,sampleIdentity} from "./sample-document.mjs";

const directory="public/specimens/";
const manifest=JSON.parse(readFileSync(directory+"manifest.json","utf8"));
const logoDataUrl="data:image/png;base64,"+readFileSync("public/logo.png").toString("base64");
const draft=buildDraft({...sampleIdentity,answers:sampleAnswers,logoDataUrl});
const expected=new Map([["dossier-exemple.pdf",draft.pageCount],["annexe-exemple.pdf",draft.annexPageCount],["declaration-preview.webp",undefined]]);
const files=manifest.assets.map(a=>a.file);
assert.equal(manifest.publicFixture,true);
assert.equal(manifest.template,PDF_TEMPLATE_VERSION,"Le spécimen doit correspondre au modèle de document");
assert.deepEqual(files.sort(),[...expected.keys()].sort(),"Liste des spécimens attendus");
for(const a of manifest.assets){
 const path=directory+a.file, b=readFileSync(path), pages=expected.get(a.file);
 assert.equal(b.length,a.bytes);
 assert.equal(createHash("sha256").update(b).digest("hex"),a.sha256);
 assert.equal(a.pages,pages,"Pagination déclarée différente du rendu de référence : "+a.file);
 if(pages!==undefined&&process.argv.includes("--pdf")){
  const options={encoding:"utf8",env:{...process.env,LC_ALL:"C"}};
  const info=execFileSync("pdfinfo",[path],options);
  assert.equal(Number(info.match(/^Pages:\s+(\d+)$/m)?.[1]),pages,"Nombre réel de pages : "+a.file);
  const isAnnex=a.file==="annexe-exemple.pdf";
  for(let page=1;page<=pages;page++){
   const words=execFileSync("pdftotext",["-layout","-f",String(page),"-l",String(page),path,"-"],options);
   assert.ok(words.includes(PDF_TEMPLATE_VERSION),a.file+" : modèle erroné page "+page);
   assert.match(words,/Exemple non valable/i,a.file+" : avertissement absent page "+page);
   assert.ok(words.includes(`Page ${page} / ${pages}`),a.file+" : pied de page absent page "+page);
   assert.equal(words.includes(sampleIdentity.declarant),isAnnex&&page===pages,"Identité du déclarant hors de l’annexe privée");
   if(!isAnnex&&page===1)assert.match(words,/VÉRIFICATION\s+INACTIVE/);
  }
 }
 console.log(a.file+" : intégrité et version OK"+(pages!==undefined?" ("+pages+" pages)":""));
}
