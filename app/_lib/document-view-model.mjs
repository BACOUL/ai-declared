// Display-only projection of an already evaluated and validated case.
// It must not infer applicability, accept unvalidated input, or issue a document.
import {LEGAL_LOCALES,legalSourceUrl} from "./legal-catalog.mjs";
import {localizeAssessment} from "./regulatory-locales.mjs";
import {localizedQuestions} from "./intake-locales.mjs";
import {MEASURE_STATES} from "./measures.mjs";
import {evidenceGuidance,codeRelevant,CODE_URL} from "./evidence-guidance.mjs";
import {documentCopyLabel} from "./document-copy.mjs";

const roles={
 fr:{provider:"Fournisseur",deployer:"Déployeur",both:"Fournisseur et déployeur",unknown:"À préciser"},
 en:{provider:"Provider",deployer:"Deployer",both:"Provider and deployer",unknown:"Requires clarification"},
 de:{provider:"Anbieter",deployer:"Betreiber",both:"Anbieter und Betreiber",unknown:"Zu klären"},
};
const unknownCopy="Non renseignée";

function copy(text,locale){
 const label=documentCopyLabel(text,locale);
 if(!label)throw Error("Missing document translation: "+text);
 return label;
}

export function projectDocumentView({assessment,answers,measures,locale="fr"}){
 if(!LEGAL_LOCALES.includes(locale))throw Error("Unsupported document locale");
 const localized=localizeAssessment(assessment,locale);
 const rows=localized.rows.map(row=>{
  const declared=measures[row.id];
  const measureLabel=declared?copy(MEASURE_STATES[declared.status],locale)
   :locale==="fr"&&row.implementation==="partielle_declaree"?"Partiellement documentée":row.implementationLabel;
  return {...row,measureLabel,evidencePoints:evidenceGuidance(row.id).map(point=>copy(point,locale))};
 });
 const responseLabels=localizedQuestions(locale).filter(q=>Object.hasOwn(answers,q.id))
  .map(q=>({id:q.id,label:q.label,value:q.options.find(o=>o.value===answers[q.id])?.label??copy(unknownCopy,locale)}));
 const sourceUrls=locale==="fr"
  ?["https://eur-lex.europa.eu/eli/reg/2024/1689/oj","https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=fr",...rows.flatMap(r=>[r.source,...r.additionalSources])]
  :[legalSourceUrl("AI_ACT_ART_4",locale),legalSourceUrl("EU_2026_1744",locale),...rows.flatMap(r=>r.localizedSources.map(s=>s.url))];
 // Keep the known, French-language Code link for now; template must label its actual language.
 if(codeRelevant(rows))sourceUrls.push(CODE_URL);
 return {locale,rows,responseLabels,sourceUrls:[...new Set(sourceUrls)],
  roleLabel:Object.hasOwn(roles[locale],answers.role)?roles[locale][answers.role]:roles[locale].unknown};
}
