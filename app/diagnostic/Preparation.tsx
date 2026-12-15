"use client";

import {useState} from "react";
import type {Locale} from "../_lib/intake-locales.mjs";

const copy = {
 fr: {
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

const topics = [
 /chat[ -]?bot|assistant|assistent|conversational|dialogsystem/,
 /image|photo|video|audio|deepfake|contenu|content|inhalt|bild|stimme/,
 /recrut|recruit|candidat|applicant|hiring|employee|salarie|bewerb|personalentscheid|beschaftigt/
];

export default function Preparation({locale}:{locale:Locale}) {
 const t=copy[locale];
 const [draft,setDraft]=useState("");
 const [shown,setShown]=useState(false);
 const normalized=draft.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase();
 const matches=topics.flatMap((pattern,i)=>pattern.test(normalized)?[i]:[]);
 return <details className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-[#243E5A]">
  <summary className="cursor-pointer font-semibold leading-6">{t.title}</summary>
  <label className="mt-3 block" htmlFor="usage-note">{t.hint}</label>
  <textarea id="usage-note" aria-label={t.title} rows={3} maxLength={500}
    autoComplete="off" spellCheck={false} placeholder={t.example}
    className="mt-3 block w-full rounded-lg border border-slate-300 bg-white p-3"
    value={draft} onChange={e=>{setDraft(e.target.value);setShown(false);}} />
  <div className="mt-3 flex flex-wrap gap-3">
   <button id="usage-suggest" type="button" disabled={!draft.trim()} onClick={()=>setShown(true)}
    className="min-h-11 rounded-lg bg-[#243E5A] px-4 font-semibold text-white disabled:opacity-50">{t.action}</button>
   <button id="usage-clear" type="button" onClick={()=>{setDraft("");setShown(false);}}
    className="min-h-11 px-2 underline">{t.clear}</button>
  </div>
  <div id="usage-prompts" aria-live="polite">
   {shown && <><p className="mt-4 font-bold">{t.heading}</p>
    <ul className="mt-2 list-disc space-y-2 pl-5">
     {(matches.length?matches:[3]).map(i=><li key={i}>{t.questions[i]}</li>)}
    </ul></>}
  </div>
 </details>;
}
