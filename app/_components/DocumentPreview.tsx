import Image from "next/image";
export default function DocumentPreview({compact=false}:{compact?:boolean}){
 return <figure className="relative mx-auto w-full max-w-[500px]">
 <div aria-hidden="true" className="absolute inset-3 translate-x-1 translate-y-2 rotate-1 rounded-xl border border-slate-200 bg-white shadow-sm"/>
 <div className="relative rounded-xl border border-[#243E5A]/15 bg-white p-3 shadow-[0_20px_65px_rgba(36,62,90,0.12)] sm:p-4">
 <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-semibold text-[#243E5A]">Spécimen de déclaration</span><span className="text-[11px] text-slate-600">2 pages + annexe</span></div>
 <a href="/specimens/dossier-exemple.pdf" target="_blank" rel="noopener noreferrer" aria-label="Ouvrir le PDF de déclaration fictive" className="block overflow-hidden rounded-md border border-slate-200 bg-white">
 <Image src="/specimens/declaration-preview.webp" alt="Première page du véritable spécimen PDF AI-Declared, avec identité fictive, mesures déclarées et mention exemple non valable" width={993} height={1404} unoptimized priority={compact} sizes="(max-width: 640px) 90vw, 460px" className="h-auto w-full"/>
 </a>
 <figcaption className="mt-3 text-xs leading-5 text-slate-600">Exemple non valable · données fictives · aucune vérification réelle.</figcaption>
 <div className="mt-3 grid gap-2"><a href="/specimens/dossier-exemple.pdf" download className="flex min-h-[44px] items-center justify-center rounded-lg border border-[#243E5A]/25 px-3 py-2 text-center text-sm font-semibold text-[#243E5A] hover:bg-[#EEF3F9]">Télécharger la déclaration PDF ↓</a>{!compact&&<a href="/specimens/annexe-exemple.pdf" download className="flex min-h-[44px] items-center justify-center rounded-lg border border-slate-200 px-3 py-2 text-center text-sm font-semibold text-[#243E5A] hover:bg-[#EEF3F9]">Télécharger l’annexe PDF fictive ↓</a>}</div>
 </div></figure>;
}
