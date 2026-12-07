import {canPrepare,validateMeasures} from "./measures.mjs";
import {projectDocumentView} from "./document-view-model.mjs";

const copies={
 fr:{warning:"EXEMPLE NON VALABLE",headers:["Statut du fichier","Référence du dossier","Date d’évaluation","Référentiel","Identifiant de règle","Article","Obligation","Applicabilité","Échéance","État déclaré","Mesure déclarée","Référence du justificatif","Source"]},
 en:{warning:"INVALID SAMPLE",headers:["File status","Report reference","Assessment date","Ruleset","Rule ID","Article","Obligation","Applicability","Due date","Declared state","Declared measure","Evidence reference","Source"]},
 de:{warning:"UNGÜLTIGES MUSTER",headers:["Dateistatus","Dokumentreferenz","Bewertungsdatum","Regelwerk","Regel-ID","Artikel","Pflicht","Anwendbarkeit","Frist","Angegebener Stand","Angegebene Maßnahme","Nachweisreferenz","Quelle"]},
};

function field(value){
 const raw=String(value??"");
 const check=raw.normalize("NFKC").replace(/^[\s\u0000-\u0020\uFEFF]+/u,"");
 const safe=/^[=+\-@]/.test(check)||/^[\t\r\n]/.test(raw)?"'"+raw:raw;
 return '"'+safe.replaceAll('"','""')+'"';
}

// Demo only. A customer's live fulfilment must use an authorized immutable snapshot.
export function buildDemoRegistryCsv({assessment,answers,declaredMeasures,documentId,locale}){
 if(!Object.hasOwn(copies,locale))throw Error("Unsupported registry locale");
 if(!/^AD-DEMO-[A-Z0-9-]{1,40}$/.test(documentId)||!canPrepare(assessment))throw Error("Invalid demo case");
 const measures=validateMeasures(assessment,declaredMeasures);
 const {rows}=projectDocumentView({assessment,answers,measures,locale});
 const c=copies[locale];
 const lines=[c.headers,...rows.filter(r=>r.status==="applicable"||r.status==="transition").map(r=>[
  c.warning,documentId,assessment.evaluationDate,assessment.version,r.id,r.article,r.title,r.statusLabel,r.due??"",r.measureLabel,
  measures[r.id]?.description??"",measures[r.id]?.evidenceRef??"",locale==="fr"?r.source:r.localizedSources[0]?.url??"",
 ])];
 return "\uFEFF"+lines.map(row=>row.map(field).join(";")).join("\r\n")+"\r\n";
}
