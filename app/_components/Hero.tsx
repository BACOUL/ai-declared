import Link from "next/link";
import DocumentPreview from "./DocumentPreview";
import {FR_HOME_COPY,type HomeContent} from "./home-copy";
export default function Hero({copy=FR_HOME_COPY}:{copy?:HomeContent}){
 return <section id="hero" className="relative overflow-hidden bg-gradient-to-br from-white via-[#F8FAFC] to-[#E8EFF7]">
 <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-10 md:px-8 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
 <div><p className="inline-flex items-center gap-2 rounded-full border border-[#243E5A]/15 bg-white px-3 py-2 text-xs font-semibold tracking-wide text-[#243E5A]"><span className="h-2 w-2 rounded-full bg-[#5F86B3]"/>AI ACT · TRANSPARENCE DES USAGES IA</p>
 <h1 className="mt-6 max-w-3xl text-[2.4rem] font-extrabold leading-[1.08] tracking-tight text-[#243E5A] sm:text-5xl lg:text-[3.55rem]">{copy.hero}<br className="hidden sm:block"/><span className="text-[#476A91]">{copy.heroSecond}</span></h1>
 <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">{copy.description}</p>
 <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href={copy.links.generate} className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-lg bg-[#243E5A] px-6 py-3 font-semibold text-white shadow-sm hover:bg-[#385779]">Démarrer le diagnostic gratuit <span aria-hidden="true">→</span></Link><Link href={copy.links.sample} className="inline-flex min-h-[54px] items-center justify-center rounded-lg border border-[#243E5A]/25 bg-white px-6 py-3 font-semibold text-[#243E5A] hover:bg-[#EEF3F9]">Découvrir la déclaration</Link></div>
 <p className="mt-4 text-sm text-slate-600">Sans compte ni paiement · Version de démonstration</p>
 <div className="mt-8 grid max-w-xl grid-cols-2 gap-3 border-t border-[#243E5A]/10 pt-5 sm:grid-cols-3">{["Références européennes","Méthode explicable","Document déclaratif"].map(item=><div key={item} className="flex items-start gap-2 text-xs font-semibold leading-5 text-[#243E5A]"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>{item}</div>)}</div>
 </div><DocumentPreview compact/>
 </div></section>;
}
