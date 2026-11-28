import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {pages} from "../../_components/site-pages";
type Slug=keyof typeof pages;
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return Object.keys(pages).map(slug=>({slug}));}
export const dynamicParams=false;
function get(slug:string){if(!Object.prototype.hasOwnProperty.call(pages,slug))notFound();return pages[slug as Slug];}
export async function generateMetadata({params}:Props):Promise<Metadata>{const p=get((await params).slug);return {title:p.title+" | AI-Declared",description:p.intro,robots:{index:false,follow:false}};}
export default async function InfoPage({params}:Props){const p=get((await params).slug);return <main id="main-content" className="min-h-[65vh]"><section className="border-b border-slate-200 bg-[#F8FAFC]"><div className="mx-auto max-w-6xl px-6 py-10 md:py-14"><nav aria-label="Fil d’Ariane" className="text-sm text-slate-600"><Link href="/fr" className="underline">Accueil</Link> / {p.label}</nav><h1 className="mt-5 max-w-4xl text-3xl font-extrabold leading-tight text-[#243E5A] md:text-5xl">{p.title}</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{p.intro}</p></div></section><div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_290px]"><article className="space-y-8">{p.sections.map(([title,body])=><section key={title} className="border-b border-slate-200 pb-7"><h2 className="text-xl font-bold text-[#243E5A] md:text-2xl">{title}</h2><p className="mt-3 leading-7 text-slate-700">{body}</p></section>)}</article><aside className="h-fit rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"><h2 className="font-bold text-[#243E5A]">Pour aller plus loin</h2><ul className="mt-4 space-y-4">{p.links.map(([label,href])=><li key={href}><a href={href} className="text-sm font-semibold text-[#243E5A] underline underline-offset-2">{label}</a></li>)}</ul><p className="mt-6 border-t border-slate-200 pt-4 text-xs leading-5 text-slate-600">Version de travail. Aucun achat ni certification officielle.</p></aside></div></main>;}
