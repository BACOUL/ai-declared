import {newToken,verificationUrl,documentQrUrl,demoRecord,digestPdf} from "./verification.mjs";
import {buildDraft} from "./document-renderer.mjs";
import {validateIdentity} from "./identity.mjs";
import {buildDemoRegistryCsv} from "./registry-export.mjs";
import {buildDemoTransparencyHtml} from "./transparency-export.mjs";
import {LEGAL_LOCALES} from "./legal-catalog.mjs";
const LIMIT=5*1024*1024;
export function validateDemoInput(input){
 if(!input||typeof input!=="object"||Array.isArray(input)||Object.keys(input).some(k=>!["answers","identity","declaredMeasures","locale"].includes(k)))throw Error("Dossier invalide");
 if(input.locale!==undefined&&!LEGAL_LOCALES.includes(input.locale))throw Error("Langue des documents non prise en charge");
 const identity=validateIdentity(input.identity);
 if(!/ficti(?:f|ve)/i.test(identity.organization)||!/ficti(?:f|ve)/i.test(identity.declarant))throw Error("Indiquez une organisation et un déclarant fictifs");
 return identity;
}
// Internal test orchestration only. The caller must enforce access, quotas and consent.
// Rendering and storage are injected; no network calls or live database credentials here.
export async function issueDemo(input,{origin,logoDataUrl,makeQr,render,store,now=new Date()}={}){
 // Snapshot all questionnaire and measure data before any asynchronous adapter.
 const snapshot=structuredClone(input);
 const identity=validateDemoInput(snapshot);
 const locale=snapshot.locale??"fr";
 if(typeof makeQr!=="function"||typeof render!=="function"||typeof store!=="function")throw Error("Adaptateurs de démonstration requis");
 const token=newToken(),documentId="AD-DEMO-"+newToken().slice(0,20).toUpperCase(),issuedDate=now.toISOString().slice(0,10);
 const url=verificationUrl(origin,token);
 const base={...identity,answers:snapshot.answers,declaredMeasures:snapshot.declaredMeasures,documentId,issuedDate,logoDataUrl,locale};
 // Reject invalid answers and measures before invoking any rendering adapter.
 const validated=buildDraft(base);
 const registryCsv=buildDemoRegistryCsv({assessment:validated.assessment,answers:snapshot.answers,
  declaredMeasures:snapshot.declaredMeasures??{},documentId,locale});
 const transparencyHtml=buildDemoTransparencyHtml({assessment:validated.assessment,documentId,locale});
 const qrUrl=documentQrUrl(origin,documentId);
 const qrDataUrl=await makeQr(qrUrl);
 const draft=buildDraft({...base,verificationDemo:{url:qrUrl,qrDataUrl}});
 async function checkedRender(name,html,expected){
  const result=await render({name,html,expectedPages:expected});
  if(!result||result.pages!==expected||!Buffer.isBuffer(result.pdf)||result.pdf.length<10000||result.pdf.length>LIMIT)throw Error("Rendu PDF de démonstration non conforme");
  digestPdf(result.pdf);
  return Buffer.from(result.pdf);
 }
 const pdf=await checkedRender("declaration",draft.html,draft.pageCount);
 const annex=await checkedRender("annexe",draft.annexHtml,draft.annexPageCount);
 const record=demoRecord({...identity,token,documentId,issuedDate,pdfBytes:pdf});
 // No private file, personal declarant, or answers sent to the registry adapter.
 // Return files only after successful registry persistence.
 await store(record);
 return {documentId,token,locale,verificationUrl:url,qrUrl,pdf:pdf.toString("base64"),annex:annex.toString("base64"),
  registryCsv:Buffer.from(registryCsv,"utf8").toString("base64"),
  transparencyHtml:Buffer.from(transparencyHtml,"utf8").toString("base64")};
}
