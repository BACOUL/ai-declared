"use client";
import {useState,useEffect,useRef} from "react";
import {applyAnswer,nextQuestion,orientation,questions,QUESTIONNAIRE_VERSION,type Answers} from "../_lib/intake.mjs";

import {evaluate} from "../_lib/regulatory.mjs";
import MeasuresForm from "./MeasuresForm";
import DeclarationOffer from "./DeclarationOffer";
import {canPrepare} from "../_lib/measures.mjs";
const labels:Record<string,string>={applicable:"Applicable selon déclarations",non_applicable:"Non applicable selon déclarations",indetermine:"À préciser",revue_specialisee:"Revue spécialisée",transition:"Délai transitoire",hors_perimetre:"Hors périmètre"};
const reasons:Record<string,string> = {
 scope_review:"Le champ territorial ou professionnel doit être précisé.",
 system_review:"La qualification du système doit être clarifiée.",
 role_review:"Votre rôle juridique doit être précisé pour ce système.",
 sensitive_review:"Une pratique potentiellement interdite ou sensible doit faire l’objet d’une analyse spécialisée.",
 risk_review:"Un domaine potentiellement à haut risque doit faire l’objet d’une analyse spécialisée.",
 biometric_review:"Les usages biométriques ou de reconnaissance des émotions exigent une analyse spécialisée.",
 exception_review:"Une exception ou un régime particulier doit être examiné."
};

export default function Diagnostic(){
 const [history,setHistory]=useState<Answers[]>([{}]);
 const [selected,setSelected]=useState("");
 const [ready,setReady]=useState(false);
 useEffect(()=>{setReady(true);},[]);
 const [prepare,setPrepare]=useState(false);
 const answers=history[history.length-1];
 const current=nextQuestion(answers);
 const result=orientation(answers);
 const assessment=current?null:evaluate(answers,new Date().toISOString().slice(0,10));
 const heading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{heading.current?.focus();},[history]);
 function advance(){if(!ready||!current||!selected)return;setHistory(old=>[...old,applyAnswer(old[old.length-1],current.id,selected)]);setSelected("");setPrepare(false);}
 function back(){setSelected("");setPrepare(false);setHistory(old=>old.length>1?old.slice(0,-1):old);}
 function restart(){setSelected("");setPrepare(false);setHistory([{}]);}
 return <main id="main-content" className="min-h-screen bg-[#F8FAFC] px-4 py-8 md:py-14">
  <div className="mx-auto max-w-3xl">
   <div className="text-sm text-slate-600"><a href="/fr" className="underline">Accueil</a> / Diagnostic gratuit</div>
   <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">
    <p className="text-xs font-bold uppercase tracking-wider text-[#243E5A]">Diagnostic gratuit · Prototype</p>
    <p className="mt-3 text-sm text-slate-600">Aucun compte, paiement ou nom d’entreprise. Les réponses restent dans cet écran jusqu’à sa fermeture ou réinitialisation, sauf demande explicite de génération dans le prototype local. Utilisez exclusivement des données fictives. Ce prototype propose une orientation réglementaire non validée ; il ne détermine pas la conformité.</p>
    {current ? <form key={current.id} onSubmit={e=>{e.preventDefault();advance();}} className="mt-8">
     <p className="text-sm font-semibold text-[#243E5A]">Question {history.length} · {current.section}</p>
     <h1 ref={heading} tabIndex={-1} className="mt-3 text-2xl font-extrabold text-[#243E5A] outline-none md:text-3xl">{current.label}</h1>
     <p id="question-help" className="mt-3 text-sm leading-relaxed text-slate-600">{current.help}</p>
     <fieldset disabled={!ready} aria-describedby="question-help" className="mt-6 space-y-3"><legend className="sr-only">Choisir votre réponse</legend>
     {current.options.map(option=><label key={option.value} className={"flex cursor-pointer items-start gap-3 rounded-lg border p-4 text-sm leading-relaxed "+(selected===option.value?"border-[#243E5A] bg-[#EEF3F9]":"border-slate-200")}><input type="radio" name={current.id} value={option.value} checked={selected===option.value} onChange={()=>setSelected(option.value)} className="mt-1 accent-[#243E5A]"/><span>{option.label}</span></label>)}
     </fieldset>
     <div className="mt-8 flex justify-between gap-4"><button type="button" onClick={back} disabled={history.length===1} className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-[#243E5A] disabled:opacity-40">Précédent</button><button type="submit" disabled={!ready||!selected} className="rounded-lg bg-[#243E5A] px-5 py-3 text-sm font-semibold text-white disabled:opacity-40">Continuer</button></div>
    </form>:<div className="mt-8">
     <h1 ref={heading} tabIndex={-1} className="text-2xl font-extrabold text-[#243E5A] outline-none">{result.kind==="review"?"Analyse complémentaire nécessaire":result.kind==="clarify"?"Informations à préciser":"Votre orientation réglementaire"}</h1>
     <p className="mt-3 leading-relaxed text-slate-700">{result.reason?reasons[result.reason]:result.kind==="clarify"?"Certaines réponses restent inconnues. Elles sont signalées sans présumer une absence d’obligation.":"Voici les obligations à examiner selon vos déclarations."}</p>
     {assessment&&<DeclarationOffer eligible={canPrepare(assessment)} open={prepare} onPrepare={()=>setPrepare(true)}/>}
     {assessment&&canPrepare(assessment)&&prepare&&<MeasuresForm key={JSON.stringify(answers)} assessment={assessment} answers={answers}/>}
     <h2 className="mt-8 text-lg font-bold text-[#243E5A]">Détail du diagnostic gratuit</h2>
     {assessment&&<section aria-label="Résultats réglementaires" className="mt-6 space-y-4"><p className="text-xs text-slate-600">Référentiel {assessment.version} · Date de référence {assessment.evaluationDate}</p>{assessment.rows.map(r=><article key={r.id} className="rounded-lg border border-slate-200 p-4"><p className="text-xs font-semibold text-slate-600">Article {r.article} · {labels[r.status]}</p><h2 className="mt-2 font-bold text-[#243E5A]">{r.title}</h2><p className="mt-2 text-sm text-slate-700">{r.reason}</p>{r.action&&<p className="mt-2 text-sm"><strong>Action à examiner :</strong> {r.action}</p>}{r.evidence&&<p className="mt-2 text-sm"><strong>Justificatif utile :</strong> {r.evidence}</p>}{r.status==="transition"&&r.due&&<p className="mt-2 text-sm">Échéance : {r.due}</p>}<a href={r.source} className="mt-2 inline-block text-sm underline text-[#243E5A]">Source européenne</a></article>)}<ul className="list-disc space-y-1 pl-5 text-xs text-slate-600">{assessment.limitations.map(l=><li key={l}>{l}</li>)}</ul></section>}
     <details className="mt-6 rounded-lg border border-slate-200 p-4"><summary className="cursor-pointer font-semibold text-[#243E5A]">Consulter mes réponses</summary><dl className="mt-4 space-y-3 text-sm">{questions.filter(q=>answers[q.id]).map(q=><div key={q.id}><dt className="font-semibold">{q.label}</dt><dd className="mt-1 text-slate-600">{q.options.find(o=>o.value===answers[q.id])?.label}</dd></div>)}</dl></details>
     <div className="mt-6 flex flex-wrap gap-3"><button onClick={back} className="rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold">Modifier la dernière réponse</button><button onClick={restart} className="rounded-lg bg-[#243E5A] px-4 py-3 text-sm font-semibold text-white">Recommencer</button></div>
     <a className="mt-6 inline-block text-sm font-semibold text-[#243E5A] underline" href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj">Consulter le règlement européen</a>
    </div>}
   </div>
   <p className="mt-5 text-xs text-slate-500">Questionnaire {QUESTIONNAIRE_VERSION} · Non certification officielle · Pas de résultat juridique définitif</p>
  </div>
 </main>
}
