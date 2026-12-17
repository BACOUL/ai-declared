"use client";
import {useState,useEffect,useRef} from "react";
import {applyAnswer,QUESTIONNAIRE_VERSION,type Answers} from "../_lib/intake.mjs";
import {localizedNextQuestion,localizedQuestions,type Locale} from "../_lib/intake-locales.mjs";
import {localizeAssessment} from "../_lib/regulatory-locales.mjs";
import {diagnosticCopy} from "./diagnostic-copy";

import {evaluate} from "../_lib/regulatory.mjs";
import Preparation from "./Preparation";
import MeasuresForm from "./MeasuresForm";
import DeclarationOffer from "./DeclarationOffer";
import {canPrepare} from "../_lib/measures.mjs";
export default function Diagnostic(){
 const [locale,setLocale]=useState<Locale>("fr");
 const t=diagnosticCopy(locale);
 const [history,setHistory]=useState<Answers[]>([{}]);
 const [selected,setSelected]=useState("");
 const [ready,setReady]=useState(false);
 useEffect(()=>{setReady(true);},[]);
 const [prepare,setPrepare]=useState(false);
 const answers=history[history.length-1];
 const current=localizedNextQuestion(answers,locale);
 const questions=localizedQuestions(locale);
 const assessment=current?null:evaluate(answers,new Date().toISOString().slice(0,10));
 const display=assessment?localizeAssessment(assessment,locale):null;
 const heading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{heading.current?.focus();},[history]);
 function advance(){if(!ready||!current||!selected)return;setHistory(old=>[...old,applyAnswer(old[old.length-1],current.id,selected)]);setSelected("");setPrepare(false);}
 function back(){setSelected("");setPrepare(false);setHistory(old=>old.length>1?old.slice(0,-1):old);}
 function restart(){setSelected("");setPrepare(false);setHistory([{}]);}
 return <main lang={locale} id="main-content" className="min-h-screen bg-[#F8FAFC] px-4 py-8 md:py-14">
  <div className="mx-auto max-w-3xl">
   <div className="flex flex-wrap items-center justify-between gap-3"><div className="text-sm text-slate-600"><a href="/fr" hrefLang="fr" className="underline">{t.home}{locale!=="fr"?" (FR)":""}</a> / {t.diagnostic}</div><label className="flex items-center gap-2 text-sm font-semibold text-[#243E5A]" htmlFor="diagnostic-language">{t.language}<select id="diagnostic-language" disabled={!ready} value={locale} onChange={e=>{const value=e.target.value;if(value==="fr"||value==="en"||value==="de")setLocale(value);}} className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 py-2"><option lang="fr" value="fr">Français</option><option lang="en" value="en">English</option><option lang="de" value="de">Deutsch</option></select></label></div>
   <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">
    <p className="text-xs font-bold uppercase tracking-wider text-[#243E5A]">{t.prototype}</p>
    <p className="mt-3 text-sm text-slate-600">{t.intro}</p>
    {ready && history.length===1 && <Preparation locale={locale}/>}
    {current ? <form key={current.id} onSubmit={e=>{e.preventDefault();advance();}} className="mt-8">
     <p className="text-sm font-semibold text-[#243E5A]">{t.question} {history.length} · {current.section}</p>
     <h1 ref={heading} tabIndex={-1} className="mt-3 text-2xl font-extrabold text-[#243E5A] outline-none md:text-3xl">{current.label}</h1>
     <p id="question-help" className="mt-3 text-sm leading-relaxed text-slate-600">{current.help}</p>
     <fieldset disabled={!ready} aria-describedby="question-help" className="mt-6 space-y-3"><legend className="sr-only">{t.choose}</legend>
     {current.options.map(option=><label key={option.value} className={"flex cursor-pointer items-start gap-3 rounded-lg border p-4 text-sm leading-relaxed "+(selected===option.value?"border-[#243E5A] bg-[#EEF3F9]":"border-slate-200")}><input type="radio" name={current.id} value={option.value} checked={selected===option.value} onChange={()=>setSelected(option.value)} className="mt-1 accent-[#243E5A]"/><span>{option.label}</span></label>)}
     </fieldset>
     <div className="mt-8 flex justify-between gap-4"><button type="button" onClick={back} disabled={history.length===1} className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-[#243E5A] disabled:opacity-40">{t.back}</button><button type="submit" disabled={!ready||!selected} className="rounded-lg bg-[#243E5A] px-5 py-3 text-sm font-semibold text-white disabled:opacity-40">{t.next}</button></div>
    </form>:<div className="mt-8">
     <h1 ref={heading} tabIndex={-1} className="text-2xl font-extrabold text-[#243E5A] outline-none">{display?.orientationLabel}</h1>
     <p className="mt-3 leading-relaxed text-slate-700">{display?.orientationReason|| (display?.orientation.kind==="clarify"?t.clarify:t.collected)}</p>
     {assessment&&<DeclarationOffer locale={locale} eligible={canPrepare(assessment)} open={prepare} onPrepare={()=>setPrepare(true)}/>}
     {assessment&&canPrepare(assessment)&&prepare&&<MeasuresForm locale={locale} key={JSON.stringify(answers)} assessment={assessment} answers={answers}/>}
     <h2 className="mt-8 text-lg font-bold text-[#243E5A]">{t.detail}</h2>
     {display&&<section aria-label={t.results} className="mt-6 space-y-4"><p className="text-xs text-slate-600">{t.framework} {display.version} · {t.date} {display.evaluationDate}</p>{display.rows.map(r=><article key={r.id} className="rounded-lg border border-slate-200 p-4"><p className="text-xs font-semibold text-slate-600">{t.article} {r.article} · {r.statusLabel}</p><h2 className="mt-2 font-bold text-[#243E5A]">{r.title}</h2><p className="mt-2 text-sm text-slate-700">{r.reason}</p>{r.action&&<p className="mt-2 text-sm"><strong>{t.action}</strong> {r.action}</p>}{r.evidence&&<p className="mt-2 text-sm"><strong>{t.evidence}</strong> {r.evidence}</p>}{r.status==="transition"&&r.due&&<p className="mt-2 text-sm">{t.deadline} {r.due}</p>}<a href={r.localizedSources[0]?.url||r.source} hrefLang={r.localizedSources[0]?.locale} className="mt-2 inline-block text-sm underline text-[#243E5A]">{t.source}</a></article>)}<ul className="list-disc space-y-1 pl-5 text-xs text-slate-600">{display.limitations.map(l=><li key={l}>{l}</li>)}</ul></section>}
     <details className="mt-6 rounded-lg border border-slate-200 p-4"><summary className="cursor-pointer font-semibold text-[#243E5A]">{t.answers}</summary><dl className="mt-4 space-y-3 text-sm">{questions.filter(q=>answers[q.id]).map(q=><div key={q.id}><dt className="font-semibold">{q.label}</dt><dd className="mt-1 text-slate-600">{q.options.find(o=>o.value===answers[q.id])?.label}</dd></div>)}</dl></details>
     <div className="mt-6 flex flex-wrap gap-3"><button onClick={back} className="rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold">{t.edit}</button><button onClick={restart} className="rounded-lg bg-[#243E5A] px-4 py-3 text-sm font-semibold text-white">{t.restart}</button></div>
     <a className="mt-6 inline-block text-sm font-semibold text-[#243E5A] underline" href={"https://eur-lex.europa.eu/eli/reg/2024/1689/oj?locale="+locale} hrefLang={locale}>{t.law}</a>
    </div>}
   </div>
   <p className="mt-5 text-xs text-slate-500">{t.footer} {QUESTIONNAIRE_VERSION} · {t.limits}</p>
  </div>
 </main>
}
