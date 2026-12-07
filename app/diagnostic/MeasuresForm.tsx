"use client";
import {useEffect,useRef,useState} from "react";
import {localizedPrice} from "./diagnostic-copy";
import {preparationText,preparationError} from "./preparation-copy";
import {localizeAssessment} from "../_lib/regulatory-locales.mjs";
import type {Locale} from "../_lib/intake-locales.mjs";
import {sampleIdentity} from "../../scripts/sample-document.mjs";
import type {Answers} from "../_lib/intake.mjs";
import {IDENTITY_FIELDS,validateIdentity,checkCoherence,type Identity} from "../_lib/identity.mjs";
import {evidenceGuidance,codeRelevant,CODE_URL} from "../_lib/evidence-guidance.mjs";
import type {evaluate} from "../_lib/regulatory.mjs";
import {buildDemoRegistryCsv} from "../_lib/registry-export.mjs";
import {buildDemoTransparencyHtml} from "../_lib/transparency-export.mjs";
import {canPrepare,eligibleRows,MEASURE_STATES,validateMeasures,type Measures,type MeasureStatus} from "../_lib/measures.mjs";
export default function MeasuresForm({assessment,answers,locale="fr"}:{assessment:ReturnType<typeof evaluate>;answers:Answers;locale?:Locale}){
 const t=(text:string)=>preparationText(text,locale);
 const [documentLocale,setDocumentLocale]=useState<Locale>(locale);
 const [measures,setMeasures]=useState<Measures>({});
 const [confirmed,setConfirmed]=useState(false);
 const [authorized,setAuthorized]=useState(false);
 const [identity,setIdentity]=useState<Partial<Identity>>({});
 const [message,setMessage]=useState("");
 const [saved,setSaved]=useState(false);
 const [busy,setBusy]=useState(false);
 const [available,setAvailable]=useState(false);
 const [preview,setPreview]=useState<{html:string;annexHtml:string;documentId:string;locale:Locale;answers:Answers;assessment:ReturnType<typeof evaluate>;declaredMeasures:Measures}|null>(null);
 const [previewBusy,setPreviewBusy]=useState(false);
 const [previewTab,setPreviewTab]=useState<"declaration"|"annexe">("declaration");
 const section=useRef<HTMLElement>(null);
 const frame=useRef<HTMLIFrameElement>(null);
 useEffect(()=>{section.current?.focus();},[]);
 useEffect(()=>{let mounted=true;fetch("/api/demo/issue",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(data=>{if(mounted)setAvailable(data?.enabled===true);}).catch(()=>{});return()=>{mounted=false;};},[]);
 const [issued,setIssued]=useState<{documentId:string;token:string;locale:Locale;pdf:string;annex:string;registryCsv:string;transparencyHtml:string}|null>(null);
 function download(base64:string,name:string,type="application/pdf"){const bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0));const url=URL.createObjectURL(new Blob([bytes],{type}));const a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 async function generate(){if(!available)return;setBusy(true);setIssued(null);setMessage("");try{const r=await fetch("/api/demo/issue",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({answers,locale:documentLocale,identity:{...identity,authorized,confirmed},declaredMeasures:measures})});const data=await r.json();if(!r.ok)throw Error(data.error||"Génération impossible");setIssued(data);setMessage("Documents fictifs générés. Aucun paiement.");}catch(e){setMessage(e instanceof Error?e.message:"Génération impossible");}finally{setBusy(false);}}
 if(!canPrepare(assessment))return <p className="mt-6 rounded-lg border border-slate-200 p-4 text-sm">{t("Les mesures ne peuvent être renseignées pour préparer un dossier tant que les obligations ne sont pas suffisamment déterminées.")}</p>;
 const rows=eligibleRows(localizeAssessment(assessment,locale));
 const resetPreview=()=>{setPreview(null);setIssued(null);setSaved(false);setMessage("");};
 function fillExample(){setIdentity(Object.fromEntries(IDENTITY_FIELDS.map(f=>[f.key,sampleIdentity[f.key]||""])));setMeasures({});setAuthorized(false);setConfirmed(false);resetPreview();}
 async function createPreview(){
  setPreviewBusy(true);setPreview(null);setMessage("");
  try{
   const previewAnswers=structuredClone(answers);
   const id=validateIdentity({...identity,authorized,confirmed});
   if(!/ficti(?:f|ve)/i.test(id.organization)||!/ficti(?:f|ve)/i.test(id.declarant))throw Error("Utilisez une organisation et un déclarant fictifs pour cet aperçu.");
   const declaredMeasures=validateMeasures(assessment,Object.fromEntries(rows.map(r=>[r.id,measures[r.id]||{status:"unknown"}])));
   const warnings=checkCoherence(assessment,declaredMeasures);if(warnings.length)throw Error(warnings.join("\n"));
   const response=await fetch("/logo.png");if(!response.ok)throw Error("Logo indisponible");
   const logoDataUrl=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=()=>reject(Error("Logo indisponible"));void response.blob().then(blob=>reader.readAsDataURL(blob),reject);});
   const {buildDraft}=await import("../_lib/document-renderer.mjs");
   const documentId="AD-DEMO-"+crypto.randomUUID().replaceAll("-","").slice(0,20).toUpperCase();
   const draft=buildDraft({...id,answers:previewAnswers,locale:documentLocale,declaredMeasures,documentId,issuedDate:new Date().toISOString().slice(0,10),logoDataUrl});
   setPreview({html:draft.html,annexHtml:draft.annexHtml,documentId,locale:documentLocale,answers:previewAnswers,assessment:draft.assessment,declaredMeasures});setPreviewTab("declaration");setMessage("Aperçu personnalisé créé. Aucun document officiel ni paiement.");
  }catch(e){setMessage(e instanceof Error?e.message:"Aperçu indisponible");}finally{setPreviewBusy(false);}
 }
 function downloadRegistry(){
  if(!preview)return;
  try {
   const csv=buildDemoRegistryCsv({assessment:preview.assessment,answers:preview.answers,declaredMeasures:preview.declaredMeasures,documentId:preview.documentId,locale:preview.locale});
   const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
   const a=document.createElement("a");a.href=url;a.download=preview.documentId+"-registry-"+preview.locale+".csv";a.click();
   setTimeout(()=>URL.revokeObjectURL(url),1000);
  }catch{setMessage("Export du registre indisponible.");}
 }
 function downloadTransparency(){
  if(!preview)return;
  try {
   const html=buildDemoTransparencyHtml({assessment:preview.assessment,documentId:preview.documentId,locale:preview.locale});
   const url=URL.createObjectURL(new Blob([html],{type:"text/html;charset=utf-8"}));
   const a=document.createElement("a");a.href=url;a.download=preview.documentId+"-transparency-"+preview.locale+".html";a.click();
   setTimeout(()=>URL.revokeObjectURL(url),1000);
  }catch{setMessage("Export de la page de transparence indisponible.");}
 }
 function printPreview(){try{const w=frame.current?.contentWindow;if(w&&preview)w.document.title=preview.documentId+"-"+(previewTab==="annexe"?"annex":"declaration")+"-"+preview.locale;if(!w)throw Error();w.focus();w.print();}catch{setMessage("Impression indisponible sur cet appareil.");}}
 const update=(id:string,patch:Partial<Measures[string]>)=>{setMeasures(old=>({...old,[id]:{...(old[id]??{status:"unknown" as const}),...patch}}));setConfirmed(false);resetPreview();};
 function validate(){try{if(!confirmed)throw Error("Confirmez les informations déclarées.");const data=Object.fromEntries(rows.map(r=>[r.id,measures[r.id]||{status:"unknown"}]));const validated=validateMeasures(assessment,data);validateIdentity({...identity,authorized,confirmed});const warnings=checkCoherence(assessment,validated);if(warnings.length)throw Error(warnings.join("\n"));setSaved(true);setMessage("Identification et mesures contrôlées. Vous pouvez consulter l’aperçu personnalisé gratuitement.");}catch(e){setSaved(false);setMessage(e instanceof Error?e.message:"Informations invalides");}}
 return <section lang={locale} id="prepare-declaration" ref={section} tabIndex={-1} className="mt-6 rounded-xl border border-slate-200 p-4 outline-none sm:p-5" aria-labelledby="measures-title"><h2 id="measures-title" className="text-xl font-bold text-[#243E5A]">{t("Préparer votre déclaration")}</h2><p className="mt-2 text-sm text-slate-600">{t("Uniquement les obligations applicables ou en transition. Pour la prévisualisation, décrivez uniquement une situation fictive, sans secrets ni pièces confidentielles. Pour cette version de test, utilisez uniquement une identité fictive. Les réponses restent dans cet écran sauf si vous demandez la génération locale de test.")}</p>
 <label className="mt-3 block text-sm font-semibold" htmlFor="document-language">{t("Langue des documents")}</label>
 <select id="document-language" className="mt-1 rounded-md border border-slate-300 p-2 text-sm" disabled={busy||previewBusy} aria-describedby="document-language-note" value={documentLocale} onChange={event=>{setDocumentLocale(event.target.value as Locale);setPreview(null);setIssued(null);setMessage("");}}>
  <option value="fr" lang="fr">Français</option><option value="en" lang="en">English</option><option value="de" lang="de">Deutsch</option>
 </select>
 <p id="document-language-note" className="mt-1 text-sm text-slate-600">{t("Cette langue s’applique aux quatre fichiers. Vos saisies restent dans leur langue d’origine.")}</p><p className="mt-3 text-sm font-semibold text-[#243E5A]">{t("Tarif prévu :")} {localizedPrice(locale)} · {t("Aperçu gratuit")}</p><button type="button" disabled={busy||previewBusy} onClick={fillExample} className="mt-4 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-[#243E5A]">{t("Remplir avec une entreprise fictive")}</button>
 {rows.map(r=>{const m=measures[r.id]||{status:"unknown" as const};return <fieldset disabled={busy||previewBusy} key={r.id} className="mt-5 space-y-3 rounded-lg border border-slate-200 p-4"><legend className="px-1 text-sm font-bold text-[#243E5A]">{t("Article")} {r.article} — {r.title}</legend><p className="text-sm">{r.action}</p><label className="block text-sm font-semibold">{t("État réel")}<select className="mt-1 block w-full rounded-md border border-slate-300 p-2" value={m.status} onChange={e=>update(r.id,{status:e.target.value as MeasureStatus})}>{Object.entries(MEASURE_STATES).map(([v,l])=><option key={v} value={v}>{t(l)}</option>)}</select></label>{["implemented","partial","planned"].includes(m.status)&&<label className="block text-sm font-semibold">{t("Mesure décrite (180 caractères maximum)")}<textarea className="mt-1 block w-full rounded-md border border-slate-300 p-2" maxLength={180} value={m.description||""} onChange={e=>update(r.id,{description:e.target.value})}/></label>}<label className="block text-sm font-semibold">{t("Référence interne du justificatif (facultative)")}<input className="mt-1 block w-full rounded-md border border-slate-300 p-2" maxLength={100} value={m.evidenceRef||""} onChange={e=>update(r.id,{evidenceRef:e.target.value})}/></label><p className="text-xs text-slate-600">{t("Justificatif utile :")} {r.evidence}</p><details className="text-xs text-slate-600"><summary className="cursor-pointer font-semibold">{t("Points à documenter")}</summary><ul className="mt-2 list-disc pl-5">{evidenceGuidance(r.id).map(item=><li key={item}>{t(item)}</li>)}</ul></details></fieldset>})}
 {codeRelevant(rows)&&<p className="mt-5 rounded-lg bg-[#EEF3F9] p-3 text-sm">{t("Le code européen de bonnes pratiques est volontaire. Documentez le chapitre signé, s’il y a lieu, ou les moyens alternatifs adéquats. Aucune adhésion n’est présumée.")} <a href={CODE_URL} hrefLang="fr" className="underline">{t("Consulter le code européen (FR)")}</a></p>}
 <fieldset disabled={busy||previewBusy} className="mt-6 space-y-3 rounded-lg border border-slate-200 p-4"><legend className="px-1 text-sm font-bold text-[#243E5A]">{t("Identification de l’organisation et du déclarant — données fictives uniquement")}</legend>{IDENTITY_FIELDS.map(f=><label key={f.key} className="block text-sm font-semibold">{t(f.label)}<input className="mt-1 block w-full rounded-md border border-slate-300 p-2" maxLength={f.max} value={identity[f.key]||""} onChange={e=>{setIdentity(old=>({...old,[f.key]:e.target.value}));setConfirmed(false);setAuthorized(false);resetPreview();}}/></label>)}<p className="text-xs text-slate-600">{t("Le nom du déclarant figurera uniquement dans l’annexe privée, sa fonction dans la déclaration principale.")}</p></fieldset>
 <label className="mt-5 flex items-start gap-3 text-sm"><input type="checkbox" disabled={busy||previewBusy} checked={authorized} onChange={e=>{setAuthorized(e.target.checked);resetPreview();}} className="mt-1 accent-[#243E5A]"/>{t("Je déclare être habilité à représenter l’organisation pour ce document.")}</label>
 <label className="mt-5 flex items-start gap-3 text-sm"><input type="checkbox" disabled={busy||previewBusy} checked={confirmed} onChange={e=>{setConfirmed(e.target.checked);resetPreview();}} className="mt-1 accent-[#243E5A]"/>{t("Je confirme que ces renseignements correspondent à la situation déclarée, à ma connaissance. Ils ne constituent pas une vérification indépendante.")}</label><button type="button" disabled={busy||previewBusy||!confirmed||!authorized||saved} onClick={validate} className="mt-4 rounded-lg bg-[#243E5A] px-4 py-3 text-sm font-semibold text-white disabled:opacity-40">{t("Contrôler mes renseignements")}</button>{message&&<p role="status" className="mt-3 text-sm text-[#243E5A]">{message.split("\n").map(line=>preparationError(line,locale)).join(" ")}</p>}{saved&&!preview&&<button type="button" disabled={busy||previewBusy} onClick={createPreview} className="mt-4 block rounded-lg bg-[#243E5A] px-5 py-3 text-sm font-bold text-white disabled:opacity-40">{previewBusy?t("Création de l’aperçu…"):t("Voir ma déclaration personnalisée")}</button>}{preview&&<section aria-label={t("Aperçu de votre dossier")} className="mt-5 space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-3"><h3 className="font-bold text-[#243E5A]">{t("Votre dossier personnalisé — exemple non valable")}</h3><div className="flex flex-wrap gap-2"><button type="button" aria-pressed={previewTab==="declaration"} onClick={()=>setPreviewTab("declaration")} className="rounded border bg-white px-3 py-2 text-sm font-semibold">{t("Déclaration")}</button><button type="button" aria-pressed={previewTab==="annexe"} onClick={()=>setPreviewTab("annexe")} className="rounded border bg-white px-3 py-2 text-sm font-semibold">{t("Annexe")}</button></div><iframe key={previewTab} ref={frame} title={previewTab==="declaration"?t("Aperçu de la déclaration"):t("Aperçu de l’annexe")} sandbox="allow-same-origin allow-modals" srcDoc={previewTab==="declaration"?preview.html:preview.annexHtml} className="h-[560px] w-full rounded border bg-white" /><button type="button" onClick={printPreview} className="rounded-lg border border-[#243E5A] px-4 py-3 text-sm font-semibold text-[#243E5A]">{t("Imprimer / enregistrer en PDF")}</button><button type="button" onClick={downloadRegistry} className="ml-2 min-h-11 rounded-lg border border-[#243E5A] px-4 py-2 text-sm font-semibold text-[#243E5A]">{t("Télécharger le registre fictif (CSV)")}</button><button type="button" onClick={downloadTransparency} className="ml-2 min-h-11 rounded-lg border border-[#243E5A] px-4 py-2 text-sm font-semibold text-[#243E5A]">{t("Télécharger la page de transparence fictive (HTML)")}</button><p className="text-xs leading-5 text-slate-600">{t("Le registre est un document de travail privé. Cet exemple ne constitue pas un justificatif.")}</p><p className="text-xs leading-5 text-slate-600">{t("Aperçu produit dans votre navigateur, sans signature ni QR actif. L’enregistrement PDF utilise la fonction d’impression de votre appareil. La délivrance automatique reste à connecter.")}</p></section>}{saved&&!issued&&available&&<button type="button" disabled={busy||previewBusy} onClick={generate} className="mt-4 ml-2 rounded-lg border border-[#243E5A] px-4 py-3 text-sm font-semibold text-[#243E5A] disabled:opacity-40">{busy?t("Génération…"):t("Générer les PDF fictifs (local uniquement)")}</button>}{issued&&<div className="mt-4 space-y-3 rounded-lg bg-[#EEF3F9] p-4"><p className="font-bold">{issued.documentId} — {t("exemple non valable")}</p><button className="block underline" onClick={()=>download(issued.pdf,issued.documentId+"-declaration-"+issued.locale+".pdf")}>{t("Télécharger la déclaration PDF")}</button><button className="block underline" onClick={()=>download(issued.annex,issued.documentId+"-annex-"+issued.locale+".pdf")}>{t("Télécharger l’annexe privée")}</button><button type="button" className="block underline" onClick={()=>download(issued.registryCsv,issued.documentId+"-registry-"+issued.locale+".csv","text/csv;charset=utf-8")}>{t("Télécharger le registre émis en test (CSV)")}</button><button type="button" className="block underline" onClick={()=>download(issued.transparencyHtml,issued.documentId+"-transparency-"+issued.locale+".html","text/html;charset=utf-8")}>{t("Télécharger la page émise en test (HTML)")}</button><a className="block underline" href={"/verification?ref="+issued.token}>{t("Vérifier le document")}</a></div>}<p className="mt-3 text-xs text-slate-500">{t("Prototype non commercial : aucun paiement. Aperçu personnalisé dans votre navigateur ; délivrance automatique en test local uniquement.")}</p></section>;
}
