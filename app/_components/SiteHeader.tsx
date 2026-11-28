"use client";
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useRef,useState} from "react";
const links=[["La déclaration","/fr/product"],["AI Act","/fr/reglementation"],["Méthodologie","/fr/methodologie"],["Offre","/fr/pricing"],["FAQ","/fr/faq"],["Vérifier","/verification"],["Contact","/fr/contact"]] as const;
export default function SiteHeader(){
 const [open,setOpen]=useState(false);const button=useRef<HTMLButtonElement>(null);const pathname=usePathname();
 useEffect(()=>{setOpen(false);},[pathname]);
 useEffect(()=>{if(!open)return;function escape(e:KeyboardEvent){if(e.key==="Escape"){setOpen(false);button.current?.focus();}}document.addEventListener("keydown",escape);return()=>document.removeEventListener("keydown",escape);},[open]);
 const active=(href:string)=>pathname===href||pathname.startsWith(href+"/");
 return <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
 <div className="bg-[#243E5A] px-4 py-1.5 text-center text-xs text-white">Prévisualisation · Service non commercial</div>
 <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
 <Link href="/fr" aria-label="AI Declared — Accueil" className="shrink-0"><Image src="/logo.png" width={1092} height={371} alt="AI Declared" priority className="h-auto w-36 sm:w-44"/></Link>
 <nav aria-label="Navigation principale" className="hidden items-center gap-3 xl:flex">{links.map(([label,href])=><Link key={href} href={href} aria-current={active(href)?"page":undefined} className={"rounded px-1 py-2 text-sm font-semibold text-[#243E5A] hover:underline "+(active(href)?"underline underline-offset-4":"")}>{label}</Link>)}</nav>
 <div className="flex items-center gap-3"><Link href="/fr/diagnostic" className="hidden min-h-[44px] items-center justify-center rounded-lg bg-[#243E5A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#385779] sm:inline-flex">Diagnostic gratuit</Link>
 <button ref={button} type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open?"Fermer le menu":"Ouvrir le menu"} onClick={()=>setOpen(!open)} className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-slate-200 text-[#243E5A] xl:hidden"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{open?<path d="M6 6l12 12M18 6L6 18"/>:<path d="M4 6h16M4 12h16M4 18h16"/>}</svg></button></div></div>
 {<nav id="mobile-navigation" aria-label="Navigation mobile" hidden={!open} className="max-h-[70vh] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-5 pt-2 shadow-lg xl:hidden"><Link href="/fr" onClick={()=>setOpen(false)} className="block rounded-md px-3 py-3 font-semibold text-[#243E5A]">Accueil</Link>{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)} aria-current={active(href)?"page":undefined} className={"block min-h-[44px] rounded-md border-b border-slate-100 px-3 py-3 font-semibold text-[#243E5A] "+(active(href)?"bg-[#EEF3F9]":"")}>{label}</Link>)}<Link href="/fr/diagnostic" onClick={()=>setOpen(false)} className="mt-4 block rounded-lg bg-[#243E5A] px-4 py-3 text-center font-semibold text-white">Démarrer le diagnostic gratuit</Link></nav>}
 </header>;
}
