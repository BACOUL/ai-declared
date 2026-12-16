"use client";

import {useState} from "react";
import {preparationTopics} from "../_lib/preparation-topics.mjs";
import type {Locale} from "../_lib/intake-locales.mjs";

const copy = {
 fr: {
  context:"Qui répond dans cet échange ? (facultatif)",
  unknown:"À préciser", active:"Un assistant IA en service", retired:"Un outil qui n’est plus utilisé", human:"Une personne seule, sans IA",
  contextHint:"Ce choix ajuste uniquement la suggestion « Assistant conversationnel ». Les autres thèmes restent disponibles.",
  edit:"Ajustez les thèmes proposés", scope:"Ces choix modifient seulement les questions de préparation. Ils ne changent pas le diagnostic.",
  topics:["Assistant conversationnel","Création de contenus","Recrutement et emploi"], reset:"Rétablir les suggestions",
  title:"Décrivez votre usage pour préparer le diagnostic",
  hint:"Aide facultative par mots-clés, sur cet appareil. Évitez les noms et les données confidentielles. Aucune réponse ne sera cochée pour vous.",
  example:"Exemple : notre chatbot répond aux clients et génère des images.",
  action:"Voir les questions à préparer", clear:"Effacer", heading:"Points à clarifier",
  questions:[
   "Qui échange avec l’assistant et comment sait-on qu’il s’agit d’une IA ?",
   "Qui crée, vérifie et diffuse les contenus générés ou modifiés ?",
   "Quel rôle joue l’outil dans les décisions concernant les candidats ou les salariés ?",
   "Qui utilise l’outil, pour quelle tâche et qui vérifie le résultat ?"
  ]
 },
 en: {
  context:"Who responds in this exchange? (optional)",
  unknown:"Not sure", active:"An AI assistant currently in use", retired:"A tool no longer in use", human:"A person working without AI",
  contextHint:"This choice only adjusts the conversational assistant suggestion. Other topics remain available.",
  edit:"Adjust the suggested topics", scope:"These choices only change the preparation questions. They do not affect your assessment.",
  topics:["Conversational assistant","Content creation","Recruitment and employment"], reset:"Restore suggestions",
  title:"Describe your use of AI to prepare for the assessment",
  hint:"Optional keyword matching on this device. Leave out names and confidential information. You choose all answers yourself.",
  example:"Example: our chatbot answers customer questions and generates images.",
  action:"Show preparation questions", clear:"Clear", heading:"Points to clarify",
  questions:[
   "Who interacts with the assistant and how do they know it is AI?",
   "Who creates, reviews and shares generated or edited content?",
   "How does the tool affect decisions about applicants or employees?",
   "Who uses the tool, for what task and who checks the result?"
  ]
 },
 de: {
  context:"Wer antwortet in diesem Austausch? (optional)",
  unknown:"Noch unklar", active:"Ein aktuell genutzter KI-Assistent", retired:"Ein nicht mehr genutztes Tool", human:"Eine Person ohne KI-Unterstützung",
  contextHint:"Diese Auswahl betrifft nur den Vorschlag zum Dialogassistenten. Andere Themen bleiben verfügbar.",
  edit:"Vorgeschlagene Themen anpassen", scope:"Ihre Auswahl ändert nur die Vorbereitungsfragen. Sie hat keinen Einfluss auf die Bewertung.",
  topics:["Dialogassistent","Erstellung von Inhalten","Personalgewinnung und Beschäftigung"], reset:"Vorschläge wiederherstellen",
  title:"Beschreiben Sie Ihren KI-Einsatz zur Vorbereitung",
  hint:"Freiwillige Stichwortsuche auf diesem Gerät. Bitte keine Namen oder vertraulichen Angaben eingeben. Sie wählen alle Antworten selbst aus.",
  example:"Beispiel: Unser Chatbot beantwortet Kundenfragen und erstellt Bilder.",
  action:"Fragen zur Vorbereitung anzeigen", clear:"Löschen", heading:"Offene Fragen",
  questions:[
   "Wer nutzt den Assistenten und woran erkennt man, dass es sich um KI handelt?",
   "Wer erstellt, prüft und veröffentlicht generierte oder bearbeitete Inhalte?",
   "Welche Rolle spielt das Tool bei Entscheidungen über Bewerber oder Beschäftigte?",
   "Wer nutzt das Tool für welche Aufgabe und wer prüft das Ergebnis?"
  ]
 }
};

export default function Preparation({locale}:{locale:Locale}) {
 const t=copy[locale];
 const [draft,setDraft]=useState("");
 const [matches,setMatches]=useState<number[]|null>(null);
 const [context,setContext]=useState("unknown");
 const detected=preparationTopics(draft);
 function editDraft(value:string) {
  setDraft(value);
  setContext("unknown");
  setMatches(null);
 }
 function suggest() {
  setMatches(context==="human" || context==="retired"
    ? detected.filter(index=>index!==0) : detected);
 }
 return <details className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-[#243E5A]">
  <summary className="cursor-pointer font-semibold leading-6">{t.title}</summary>
  <label className="mt-3 block" htmlFor="usage-note">{t.hint}</label>
  <textarea id="usage-note" aria-label={t.title} rows={3} maxLength={500}
    autoComplete="off" spellCheck={false} placeholder={t.example}
    className="mt-3 block w-full rounded-lg border border-slate-300 bg-white p-3"
    value={draft} onChange={e=>editDraft(e.target.value)} />
  {detected.includes(0) && <div className="mt-4">
   <label htmlFor="usage-context" className="block font-semibold">{t.context}</label>
   <select id="usage-context" aria-describedby="usage-context-hint" value={context}
    className="mt-2 min-h-11 w-full min-w-0 rounded-lg border border-slate-300 bg-white p-2"
    onChange={event=>{
     const value=event.target.value;
     setContext(value);
     // Keep any manual changes to content or employment topics.
     setMatches(previous=>previous===null ? null :
      (value==="human" || value==="retired" ? [] : [0]).concat(previous.filter(i=>i!==0)));
    }}>
    <option value="unknown">{t.unknown}</option>
    <option value="active">{t.active}</option>
    <option value="retired">{t.retired}</option>
    <option value="human">{t.human}</option>
   </select>
   <p id="usage-context-hint" className="mt-2 text-slate-600">{t.contextHint}</p>
  </div>}
  <div className="mt-3 flex flex-wrap gap-3">
   <button id="usage-suggest" type="button" disabled={!draft.trim()} onClick={suggest}
    className="min-h-11 rounded-lg bg-[#243E5A] px-4 font-semibold text-white disabled:opacity-50">{matches===null?t.action:t.reset}</button>
   <button id="usage-clear" type="button" onClick={()=>editDraft("")}
    className="min-h-11 px-2 underline">{t.clear}</button>
  </div>
  {matches!==null && <fieldset id="usage-topics" className="mt-5 min-w-0">
   <legend className="font-semibold">{t.edit}</legend>
   <p className="mt-1 text-slate-600">{t.scope}</p>
   <div className="mt-2 flex flex-wrap gap-2">
    {t.topics.map((label,i)=><label key={i} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2">
     <input type="checkbox" className="h-4 w-4 shrink-0 accent-[#243E5A]" checked={matches.includes(i)}
      onChange={event=>setMatches(event.target.checked
       ? [...matches,i].sort((a,b)=>a-b)
       : matches.filter(index=>index!==i))}/>
     {label}
    </label>)}
   </div>
  </fieldset>}
  <div id="usage-prompts" aria-live="polite" aria-atomic="true">
   {matches!==null && <><p className="mt-4 font-bold">{t.heading}</p>
    <ul className="mt-2 list-disc space-y-2 pl-5">
     {(matches.length?matches:[3]).map(i=><li key={i}>{t.questions[i]}</li>)}
    </ul></>}
  </div>
 </details>;
}
