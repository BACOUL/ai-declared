"use client";

import {useState} from "react";

const copy = {
  fr: {
    title: "Professional · Historique des versions", language: "Langue de l’aperçu",
    note: "Données fictives. Cet aperçu fonctionne sans compte et ne sauvegarde rien.",
    simulate: "Simuler un compte sans système", none: "Aucun système accessible pour ce compte.",
    system: "Système d’IA", names: ["Assistance client", "Traduction", "Recherche interne"],
    archived: "Archivé", empty: "Aucune version enregistrée pour ce système.",
    version: "Version", more: "Voir les versions précédentes",
  },
  en: {
    title: "Professional · Version history", language: "Preview language",
    note: "Sample data. This preview needs no account and saves nothing.",
    simulate: "Simulate an account without systems", none: "No systems available for this account.",
    system: "AI system", names: ["Customer support", "Translation", "Internal search"],
    archived: "Archived", empty: "No versions saved for this system.",
    version: "Version", more: "Show older versions",
  },
  de: {
    title: "Professional · Versionsverlauf", language: "Sprache der Vorschau",
    note: "Fiktive Daten. Die Vorschau benötigt kein Konto und speichert nichts.",
    simulate: "Konto ohne Systeme simulieren", none: "Für dieses Konto sind keine Systeme verfügbar.",
    system: "KI-System", names: ["Kundenservice", "Übersetzung", "Interne Suche"],
    archived: "Archiviert", empty: "Für dieses System sind keine Versionen gespeichert.",
    version: "Version", more: "Ältere Versionen anzeigen",
  },
};

const systems = [
  {org: "Atlas", archived: false, versions: [
    {number: 3, date: "2026-12-15", language: "FR"},
    {number: 2, date: "2026-12-08", language: "EN"},
    {number: 1, date: "2026-12-01", language: "DE"},
  ]},
  {org: "Orion", archived: true, versions: [{number: 1, date: "2026-11-18", language: "DE"}]},
  {org: "Orion", archived: false, versions: []},
];

export default function HistoryPreview() {
  const [locale, setLocale] = useState<keyof typeof copy>("fr");
  const [index, setIndex] = useState(0);
  const c = copy[locale];
  const [withoutSystems, setWithoutSystems] = useState(false);
  const system = withoutSystems ? null : systems[index];
  const selectStyle = "mt-1 block w-full min-w-0 rounded-lg border border-slate-400 bg-white p-2 text-base";
  return (
    <section lang={locale} aria-labelledby="history-title" className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-[#243E5A] sm:p-6">
      <h2 id="history-title" className="text-xl font-bold">{c.title}</h2>
      <p className="mt-2 text-sm leading-6">{c.note}</p>
      <div className="my-5 grid gap-3 text-sm font-semibold sm:grid-cols-[1fr_2fr]">
        <label className="min-w-0">{c.language}
          <select className={selectStyle} value={locale} onChange={e => setLocale(e.target.value as keyof typeof copy)}>
            <option lang="fr" value="fr">Français</option>
            <option lang="en" value="en">English</option>
            <option lang="de" value="de">Deutsch</option>
          </select>
        </label>
        {system && <label className="min-w-0">{c.system}
          <select className={selectStyle} value={index} onChange={e => setIndex(Number(e.target.value))}>
            {systems.map((s, i) => <option key={i} value={i}>{s.org} · {c.names[i]}{s.archived && " — " + c.archived}</option>)}
          </select>
        </label>}
      </div>
      <label className="mb-4 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={withoutSystems} onChange={e => {
          setWithoutSystems(e.target.checked);
          setIndex(0);
        }}/>
        {c.simulate}
      </label>
      <div aria-live="polite">
        {!system ? <p>{c.none}</p> : <>
        {system.archived && <p className="mb-2 text-sm font-bold">{c.archived}</p>}
        <Versions key={index} system={system} locale={locale}/>
        </>}
      </div>
    </section>
  );
}

function Versions({system, locale}: {system: typeof systems[number], locale: keyof typeof copy}) {
  const [count, setCount] = useState(2);
  const c = copy[locale];
  if (!system.versions.length) return <p>{c.empty}</p>;
  const dates = new Intl.DateTimeFormat(locale, {dateStyle: "medium", timeZone: "UTC"});
  return <>
    <ol className="divide-y divide-slate-200 rounded-lg bg-white px-3 text-sm">
      {system.versions.slice(0, count).map(v =>
        <li key={v.number} className="flex flex-wrap items-center justify-between gap-2 py-3">
          <strong>{c.version} {v.number}</strong>
          <time dateTime={v.date}>{dates.format(new Date(v.date))}</time>
          <span className="rounded bg-slate-100 px-2 py-1 font-semibold">{v.language}</span>
        </li>)}
    </ol>
    {count < system.versions.length && <button type="button" className="mt-3 py-2 text-sm font-semibold underline" onClick={() => setCount(n => n + 2)}>{c.more}</button>}
  </>;
}
