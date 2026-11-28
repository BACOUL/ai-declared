"use client";
import {useEffect,useRef,useState} from "react";
export default function DocumentPreview({compact=false}:{compact?:boolean}){
 const frame=useRef<HTMLDivElement>(null);const [scale,setScale]=useState(0.5);
 useEffect(()=>{const el=frame.current;if(!el)return;const update=()=>setScale(el.clientWidth/718);update();const observer=new ResizeObserver(update);observer.observe(el);return()=>observer.disconnect();},[]);
 return <div className="relative mx-auto w-full max-w-[500px]">
 <div aria-hidden="true" className="absolute inset-3 translate-x-2 translate-y-2 rotate-2 rounded-xl border border-slate-200 bg-white shadow-sm"/>
 <div className="relative rounded-xl border border-[#243E5A]/15 bg-white p-3 shadow-[0_20px_65px_rgba(36,62,90,0.12)] sm:p-4">
 <div className="mb-3 flex items-center justify-between gap-2"><span className="flex items-center gap-2 text-xs font-semibold text-[#243E5A]"><span className="h-2 w-2 rounded-full bg-[#5F86B3]"/>Spécimen de déclaration</span><span className="text-[11px] font-medium text-slate-500">2 pages + annexe</span></div>
 <div ref={frame} className={"relative overflow-hidden rounded-md border border-slate-200 bg-white "+(compact?"aspect-[718/870]":"aspect-[718/1035]")}>
 <iframe title="Aperçu du spécimen fictif de déclaration de transparence IA" src="/api/demo/sample" sandbox="" tabIndex={-1} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 origin-top-left border-0" style={{width:718,height:1050,transform:"scale("+scale+")"}}/>
 </div>
 <div className="mt-3 flex items-center justify-between gap-3"><span className="text-[11px] text-slate-500">Exemple non valable · données fictives</span><a href="/api/demo/sample" target="_blank" rel="noopener noreferrer" className="shrink-0 rounded px-1 py-2 text-xs font-semibold text-[#243E5A] underline underline-offset-2">Ouvrir le spécimen ↗</a></div>
 </div></div>;
}
