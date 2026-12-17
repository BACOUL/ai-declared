import {canPrepare} from "./measures.mjs";
import {legalSourceUrl} from "./legal-catalog.mjs";

const copy={
 fr:{
  title:"Page de transparence IA",sample:"EXEMPLE FICTIF — NE PAS PUBLIER",reference:"Référence fictive",
  date:"Date de l’évaluation",source:"Texte officiel : article 50 du règlement sur l’IA",notices:"Exemples de mentions à adapter",
  aside:"Cette page volontaire ne remplace ni une mention visible au moment de la première interaction ou exposition lorsqu’elle est requise, ni un marquage technique applicable. Ces exemples ne prouvent pas la conformité.",
  empty:"Aucune des mentions types de cet exemple n’a été sélectionnée. Cela ne dispense pas d’examiner les obligations propres à votre situation.",
  interaction:"Vous échangez avec un assistant utilisant l’intelligence artificielle.",
  deepfake:"Ce contenu a été généré ou manipulé artificiellement.",
  publicText:"Ce texte a été généré ou manipulé à l’aide de l’intelligence artificielle.",
 },
 en:{
  title:"AI transparency page",sample:"FICTITIOUS SAMPLE — DO NOT PUBLISH",reference:"Sample reference",
  date:"Assessment date",source:"Official text: Article 50 of the AI Act",notices:"Sample notices to adapt",
  aside:"This voluntary page does not replace a notice visible at first interaction or exposure where required, or any applicable technical marking. These examples do not establish compliance.",
  empty:"None of the standard notices in this sample were selected. The obligations specific to your situation still need to be assessed.",
  interaction:"You are interacting with an assistant that uses artificial intelligence.",
  deepfake:"This content has been artificially generated or manipulated.",
  publicText:"This text has been generated or manipulated using artificial intelligence.",
 },
 de:{
  title:"Transparenzseite für KI",sample:"FIKTIVES MUSTER — NICHT VERÖFFENTLICHEN",reference:"Musterreferenz",
  date:"Bewertungsdatum",source:"Amtlicher Text: Artikel 50 der KI-Verordnung",notices:"Musterhinweise zur Anpassung",
  aside:"Diese freiwillige Seite ersetzt weder einen gegebenenfalls erforderlichen sichtbaren Hinweis bei der ersten Interaktion oder Wahrnehmung noch eine anwendbare technische Kennzeichnung. Die Beispiele belegen keine Konformität.",
  empty:"Keiner der Musterhinweise wurde für dieses Beispiel ausgewählt. Die für Ihre Situation geltenden Pflichten sind weiterhin zu prüfen.",
  interaction:"Sie interagieren mit einem Assistenten, der künstliche Intelligenz einsetzt.",
  deepfake:"Dieser Inhalt wurde künstlich erzeugt oder manipuliert.",
  publicText:"Dieser Text wurde mithilfe künstlicher Intelligenz erzeugt oder manipuliert.",
 },
};
const kinds=[["T50-1","interaction"],["T50-4A","deepfake"],["T50-4B","publicText"]];
const escape=value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");

// Publication is not part of this demo. Only a narrowly selected set of
// generated data enters the HTML, never organisation fields or private answers.
export function buildDemoTransparencyHtml({assessment,documentId,locale}){
 if(!Object.hasOwn(copy,locale))throw Error("Unsupported transparency locale");
 if(!/^AD-DEMO-[A-Z0-9-]{1,40}$/.test(documentId)||!canPrepare(assessment)||
    !/^\d{4}-\d{2}-\d{2}$/.test(assessment.evaluationDate))throw Error("Invalid demo case");
 const c=copy[locale];
 const notices=kinds.filter(([id])=>assessment.rows.some(r=>r.id===id&&r.status==="applicable"))
  .map(([,name])=>"<li>"+escape(c[name])+"</li>").join("");
 return '<!doctype html><html lang="'+locale+'"><head><meta charset="utf-8">'+
  '<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow">'+
  '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; base-uri \'none\'; form-action \'none\'">'+
  '<title>'+escape(c.title)+'</title><style>body{margin:0;font:1rem/1.6 system-ui,sans-serif;color:#243e5a;background:#f6f8fc}main{max-width:42rem;margin:auto;padding:2rem 1rem}h1{line-height:1.2}.sample{font-weight:bold;background:#fff2d6;padding:.65rem}a{color:#174a78}</style></head>'+
  '<body><main><p class="sample">'+escape(c.sample)+'</p><h1>'+escape(c.title)+'</h1><p>'+escape(c.reference)+': '+escape(documentId)+'<br>'+escape(c.date)+': <time datetime="'+escape(assessment.evaluationDate)+'">'+escape(assessment.evaluationDate)+'</time></p>'+
  '<section><h2>'+escape(c.notices)+'</h2>'+(notices?'<ul>'+notices+'</ul>':'<p>'+escape(c.empty)+'</p>')+'</section><p>'+escape(c.aside)+'</p>'+
  '<p><a rel="noreferrer" href="'+escape(legalSourceUrl("AI_ACT_ART_50",locale))+'">'+escape(c.source)+'</a></p></main></body></html>';
}
