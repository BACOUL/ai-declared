import type {Locale} from "../_lib/intake-locales.mjs";
import {DECLARATION_PRICE_HT,PROFESSIONAL_PROPOSED_CENTS} from "../_lib/offer";

const copy={
 fr:{heading:"Comparer les formules",free:"Gratuit",diagnostic:"Diagnostic gratuit",guide:"Orientation et sources, sans compte ni paiement.",
 once:"en achat unique",essential:"Pour un système : dossier PDF et annexe, registre CSV et page HTML à intégrer soi-même.",
 monthly:"par mois",pro:"Pour le suivi : registre privé en ligne, historique et page de transparence hébergée sur publication volontaire.",
 estimated:"Tarif proposé, à valider",notAvailable:"Abonnement non disponible",notice:"Aucune vente ouverte. Vous pouvez tester le diagnostic et un dossier fictif.",tax:"HT"},
 en:{heading:"Compare plans",free:"Free",diagnostic:"Free assessment",guide:"Guidance and sources, with no account or payment.",
 once:"one-time purchase",essential:"For one system: PDF dossier and annex, CSV register and an HTML page to integrate yourself.",
 monthly:"per month",pro:"For ongoing use: online private register, version history and a hosted transparency page you can choose to publish.",
 estimated:"Proposed price, pending approval",notAvailable:"Subscription not available",notice:"Sales are not open. You can try the assessment and a fictitious dossier.",tax:"excl. VAT"},
 de:{heading:"Angebote vergleichen",free:"Kostenlos",diagnostic:"Kostenloser Check",guide:"Orientierung und Quellen, ohne Konto oder Zahlung.",
 once:"einmaliger Kauf",essential:"Für ein System: PDF-Dossier und Anhang, CSV-Register und eine HTML-Seite zur eigenen Einbindung.",
 monthly:"pro Monat",pro:"Für die laufende Pflege: privates Online-Register, Versionsverlauf und eine gehostete Transparenzseite zur freiwilligen Veröffentlichung.",
 estimated:"Preisvorschlag, noch nicht bestätigt",notAvailable:"Abonnement nicht verfügbar",notice:"Der Verkauf ist noch geschlossen. Sie können den Check und ein fiktives Dossier ausprobieren.",tax:"zzgl. MwSt."},
};
const languageTags={fr:"fr-FR",en:"en-IE",de:"de-DE"};
const money=(value:number,locale:Locale,digits:number)=>new Intl.NumberFormat(languageTags[locale],{style:"currency",currency:"EUR",minimumFractionDigits:digits,maximumFractionDigits:digits}).format(value).replace(/[\u00a0\u202f]/g," ")+" "+copy[locale].tax;
export default function OfferComparison({locale="fr",compact=false}:{locale?:Locale;compact?:boolean}){
 const c=copy[locale];
 const entries=[
  {id:"diagnostic",name:c.diagnostic,price:c.free,description:c.guide,availability:null},
  {id:"essential",name:"Essential",price:money(DECLARATION_PRICE_HT,locale,0)+" · "+c.once,description:c.essential,availability:null},
  {id:"professional",name:"Professional",price:money(PROFESSIONAL_PROPOSED_CENTS/100,locale,2)+" · "+c.monthly,description:c.pro,availability:c.estimated+". "+c.notAvailable+"."},
 ];
 const cards=<><ul className="mt-4 grid gap-3 md:grid-cols-3">{entries.map(item=><li key={item.id} data-plan={item.id} className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 p-4"><h3 className="font-bold text-[#243E5A]">{item.name}</h3><p className="mt-1 text-sm font-semibold">{item.price}</p><p className="mt-2 text-sm leading-6 text-slate-700">{item.description}</p>{item.availability&&<p className="mt-2 text-xs font-semibold text-slate-700">{item.availability}</p>}</li>)}</ul><p className="mt-3 text-xs leading-5 text-slate-700">{c.notice}</p></>;
 return compact?<details className="mt-5 border-t border-slate-200 pt-4"><summary className="cursor-pointer font-semibold text-[#243E5A]">{c.heading}</summary>{cards}</details>:<section aria-label={c.heading}><h2 className="text-xl font-bold text-[#243E5A]">{c.heading}</h2>{cards}</section>;
}
