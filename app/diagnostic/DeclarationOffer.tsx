"use client";
import {DECLARATION_NAME,DECLARATION_PRICE_LABEL} from "../_lib/offer";
import Link from "next/link";
export default function DeclarationOffer({eligible,open,onPrepare}:{eligible:boolean;open:boolean;onPrepare:()=>void}){
 if(!eligible)return <section aria-label="Orientation avant commande" className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5"><h2 className="text-xl font-bold text-[#243E5A]">Analyse complémentaire nécessaire</h2><p className="mt-2 text-sm leading-6 text-slate-700">Les réponses actuelles ne permettent pas de préparer une déclaration dans le périmètre du service. Précisez les éléments signalés ou demandez un avis spécialisé. Aucun achat n’est proposé.</p><Link className="mt-3 inline-block font-semibold underline text-[#243E5A]" href="/fr/compliance">Comprendre le périmètre</Link></section>;
 return <section aria-labelledby="offer-title" className="mt-6 overflow-hidden rounded-xl border border-[#243E5A]/25 bg-white shadow-sm">
 <div className="bg-[#243E5A] px-5 py-3 text-sm font-semibold text-white">Votre diagnostic est terminé · Préparez votre dossier</div>
 <div className="p-5 md:p-6">
 <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-wider text-[#5F86B3]">Document professionnel personnalisé</p><h2 id="offer-title" className="mt-2 text-xl font-extrabold text-[#243E5A]">{DECLARATION_NAME}</h2><p className="mt-2 text-sm text-slate-600">Pour un système d’IA, selon les réponses déclarées.</p></div><div><p className="text-2xl font-extrabold text-[#243E5A]">{DECLARATION_PRICE_LABEL}</p><p className="text-xs text-slate-600">Tarif de lancement prévu</p></div></div>
 <ul className="mt-5 space-y-2 text-sm leading-6 text-slate-700">{["Déclaration principale de deux pages","Annexe détaillée : obligations, mesures et justificatifs","Références européennes et pistes d’action","Référence documentaire et QR prévus pour la délivrance"].map(item=><li key={item} className="flex gap-2"><span aria-hidden="true" className="font-bold text-[#243E5A]">✓</span>{item}</li>)}</ul>
 <p className="mt-4 text-xs leading-5 text-slate-600">Document déclaratif volontaire. Ni certification officielle, ni preuve de conformité. Le diagnostic reste gratuit.</p>
 <div className="mt-5 flex flex-wrap gap-3"><button type="button" aria-expanded={open} aria-controls={open?"prepare-declaration":undefined} onClick={onPrepare} className="min-h-[44px] rounded-lg bg-[#243E5A] px-5 py-3 text-sm font-bold text-white">{open?"Préparation ouverte":"Préparer ma déclaration — "+DECLARATION_PRICE_LABEL}</button><a href="/specimens/dossier-exemple.pdf" target="_blank" rel="noopener noreferrer" className="min-h-[44px] rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-[#243E5A]">Voir le spécimen PDF</a></div>
 <p className="mt-3 text-xs text-slate-600">Prévisualisation gratuite : données fictives uniquement, aucun paiement ni commande réelle.</p>
 </div></section>;
}
