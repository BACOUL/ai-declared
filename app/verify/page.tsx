import type {Metadata} from "next";
import Link from "next/link";
export const metadata:Metadata={title:"Vérifier une déclaration IA — AI-Declared",description:"Référence documentaire et modalités de vérification AI-Declared.",robots:{index:false,follow:false},referrer:"no-referrer"};
export default async function VerifyPage({searchParams}:{searchParams:Promise<{id?:string|string[]}>}){
 const value=(await searchParams).id;
 const id=typeof value==="string"&&/^AD-DEMO-[A-Z0-9-]{1,40}$/.test(value)?value:null;
 return <main id="main-content" className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
 <p className="text-xs font-semibold uppercase tracking-wider text-[#5F86B3]">AI-Declared · Vérification documentaire</p>
 <h1 className="mt-3 text-3xl font-extrabold text-[#243E5A] md:text-4xl">Vérifier une déclaration de transparence IA</h1>
 <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-700">Le QR de la déclaration vous oriente vers cette page et permet de retrouver sa référence sans transmettre les réponses de l’entreprise.</p>
 {id&&<section className="mt-7 rounded-lg border border-slate-200 bg-[#F8FAFC] p-5"><h2 className="font-bold text-[#243E5A]">Référence lue dans le QR</h2><p className="mt-2 break-all font-mono text-lg text-[#243E5A]">{id}</p><p className="mt-2 text-sm text-slate-600">Exemple non valable · Référence fournie, non authentifiée.</p></section>}
 {value!==undefined&&!id&&<p role="status" className="mt-5 rounded-lg border border-slate-200 p-4 text-sm">Format de référence de démonstration incorrect. Aucun document n’a été validé.</p>}
 <div className="mt-8 border-l-4 border-[#243E5A] bg-[#F8FAFC] p-5 text-sm leading-relaxed text-slate-700"><strong>Le QR code ne prouve pas l’authenticité du document.</strong> Aucun registre commercial ni signature numérique vérifiable n’est actif dans cette prévisualisation.</div>
 <section className="mt-9"><h2 className="text-xl font-bold text-[#243E5A]">1. Obtenir le PDF original</h2><p className="mt-3 leading-relaxed text-slate-700">Demandez le fichier original à l’organisation qui vous a transmis sa déclaration. Une capture ou une impression ne permet pas de contrôler l’intégrité du fichier.</p></section>
 <section className="mt-8"><h2 className="text-xl font-bold text-[#243E5A]">2. Comparer les références</h2><p className="mt-3 leading-relaxed text-slate-700">Vérifiez que la référence affichée correspond à celle du PDF. Cette comparaison ne constitue pas une authentification indépendante.</p></section>
 <section className="mt-8"><h2 className="text-xl font-bold text-[#243E5A]">3. Comprendre les limites</h2><p className="mt-3 leading-relaxed text-slate-700">Une déclaration AI-Declared est documentaire et déclarative. Elle ne constitue ni une certification officielle ni une preuve de conformité au règlement européen sur l’IA.</p></section>
 <div className="mt-10 flex flex-wrap gap-4"><Link className="rounded-lg bg-[#243E5A] px-5 py-3 font-semibold text-white" href="/fr/product">Consulter le spécimen</Link><Link className="rounded-lg border border-slate-300 px-5 py-3 font-semibold text-[#243E5A]" href="/fr/compliance">Périmètre et limites</Link></div>
 </main>;
}
