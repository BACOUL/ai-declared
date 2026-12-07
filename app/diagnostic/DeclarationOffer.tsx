"use client";
import {diagnosticCopy,localizedPrice} from "./diagnostic-copy";
import type {Locale} from "../_lib/intake-locales.mjs";
import Link from "next/link";
import OfferComparison from "../_components/OfferComparison";
export default function DeclarationOffer({eligible,open,onPrepare,locale="fr"}:{eligible:boolean;open:boolean;onPrepare:()=>void;locale?:Locale}){
 const t=diagnosticCopy(locale);const price=localizedPrice(locale);
 if(!eligible)return <section aria-label={t.blockedRegion} className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5"><h2 className="text-xl font-bold text-[#243E5A]">{t.blockedTitle}</h2><p className="mt-2 text-sm leading-6 text-slate-700">{t.blockedText}</p><Link className="mt-3 inline-block font-semibold underline text-[#243E5A]" href="/fr/compliance">{t.scopeLink}</Link></section>;
 return <section aria-labelledby="offer-title" className="mt-6 overflow-hidden rounded-xl border border-[#243E5A]/25 bg-white shadow-sm">
 <div className="bg-[#243E5A] px-5 py-3 text-sm font-semibold text-white">{t.offerHeader}</div>
 <div className="p-5 md:p-6">
 <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-wider text-[#5F86B3]">{t.personalized}</p><h2 id="offer-title" className="mt-2 text-xl font-extrabold text-[#243E5A]">Essential : {t.name}</h2><p className="mt-2 text-sm text-slate-600">{t.perSystem}</p></div><div><p className="text-2xl font-extrabold text-[#243E5A]">{price}</p><p className="text-xs text-slate-600">{t.launchPrice}</p></div></div>
 <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-700">{[t.mainDoc,t.annex,t.refs,t.qr].map(item=><li key={item} className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#243E5A]">✓</span>{item}</li>)}</ul>
 <p className="mt-4 text-xs leading-5 text-slate-600">{t.voluntary}</p>
 {locale!=="fr"&&<p role="note" className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">{t.frOnly}</p>}
 <div className="mt-5 flex flex-wrap gap-3"><button type="button" aria-expanded={open} aria-controls={open?"prepare-declaration":undefined} onClick={onPrepare} className="min-h-[44px] rounded-lg bg-[#243E5A] px-5 py-3 text-sm font-bold text-white">{open?t.opened:t.prepare+" — "+price}</button><a href="/specimens/dossier-exemple.pdf" target="_blank" rel="noopener noreferrer" className="min-h-[44px] rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-[#243E5A]">{t.specimen}</a></div>
 <p className="mt-3 text-xs text-slate-600">{t.demo}</p>
 <OfferComparison locale={locale} compact/>
 </div></section>;
}
