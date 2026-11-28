import Hero from "./_components/Hero";
import UseCaseDecisionTable from "./_components/UseCaseDecisionTable";
import Features from "./_components/Features";
import HowItWorks from "./_components/HowItWorks";
import FAQ from "./_components/FAQ";
import FinalCTA from "./_components/FinalCTA";
import { FR_HOME_COPY } from "./_components/home-copy";

export default function Home() {
  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <nav aria-label="Navigation principale" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-5">
          <a href="/" className="text-xl font-extrabold tracking-tight text-[#0B3A63]">AI<span className="text-[#1FB6C1]">-Declared</span></a>
          <div className="flex flex-wrap gap-5 text-sm font-semibold text-[#0B3A63]">
            <a href="#reglementation">Réglementation</a><a href="#features">Document</a><a href="#tarifs">Tarifs</a><a href="#faq">FAQ</a>
          </div>
          <a href="#diagnostic" className="rounded-lg bg-[#0B3A63] px-4 py-3 text-sm font-semibold text-white">Découvrir le diagnostic</a>
        </nav>
      </header>
      <main id="main-content">
        <Hero />
        <UseCaseDecisionTable />
        <Features />
        <HowItWorks />
        <section id="reglementation" className="mx-auto max-w-7xl px-6 py-12">
          <h2 className="text-3xl font-extrabold text-[#0B3A63]">Un cadre européen, des obligations qui dépendent de votre usage</h2>
          <p className="mt-4 max-w-3xl text-slate-700">Le règlement européen sur l’intelligence artificielle distingue notamment les rôles, les types de systèmes et les situations d’usage. La matrice réglementaire et les règles de décision du service sont en préparation.</p>
          <a href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj" className="mt-5 inline-block font-semibold text-[#0B3A63] underline">Consulter le texte officiel</a>
        </section>
        <section id="diagnostic" className="bg-[#F8FAFC] py-12">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-3xl font-extrabold text-[#0B3A63]">Diagnostic gratuit — en préparation</h2>
            <p className="mt-4 text-slate-700">Le futur parcours commencera par quelques questions sur votre rôle, votre système et son contexte d’utilisation. Le diagnostic n’est pas encore ouvert : aucun résultat réglementaire n’est délivré dans cette version.</p>
          </div>
        </section>
        <section id="document" className="mx-auto max-w-5xl px-6 py-12">
          <h2 className="text-3xl font-extrabold text-[#0B3A63]">Structure du document envisagé</h2>
          <p className="mt-3 text-sm text-slate-600">Maquette de contenu — aucun PDF délivré.</p>
          <div className="mt-6 rounded-xl border border-slate-200 p-6">
            {FR_HOME_COPY.features.map(item => <article key={item.id} className="border-b border-slate-200 py-4 last:border-0"><h3 className="font-semibold text-[#0B3A63]">{item.id} — {item.title}</h3><p className="mt-2 text-sm text-slate-600">{item.text}</p></article>)}
          </div>
        </section>
        <section id="tarifs" className="bg-[#F8FAFC] py-12">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-center text-3xl font-extrabold text-[#0B3A63]">Offres envisagées</h2>
            <p className="mt-3 text-center text-slate-600">Tarifs et périmètre à valider. Aucun achat possible.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <article className="rounded-2xl border border-slate-200 bg-white p-7"><h3 className="text-xl font-bold text-[#0B3A63]">Dossier de transparence IA</h3><p className="mt-3 text-slate-600">Produit prioritaire : documentation des usages, obligations à examiner et mesures de transparence.</p><p className="mt-5 text-sm font-semibold text-[#0B3A63]">En préparation</p></article>
              <article className="rounded-2xl border border-slate-200 bg-white p-7"><h3 className="text-xl font-bold text-[#0B3A63]">Registre des usages IA</h3><p className="mt-3 text-slate-600">Produit ultérieur : inventaire des systèmes et documentation des responsabilités.</p><p className="mt-5 text-sm font-semibold text-[#0B3A63]">À étudier</p></article>
            </div>
          </div>
        </section>
        <FAQ />
        <FinalCTA copy={FR_HOME_COPY} />
        <section className="mx-auto max-w-5xl px-6 py-10 text-sm text-slate-600">
          <h2 id="verification" className="text-lg font-bold text-[#0B3A63]">Vérification des documents</h2><p className="mt-2">Le mécanisme de vérification est en préparation. Aucun document n’est délivré.</p>
          <h2 id="confidentialite" className="mt-6 text-lg font-bold text-[#0B3A63]">Confidentialité</h2><p className="mt-2">Cette maquette ne collecte aucune réponse au questionnaire et ne comporte aucun paiement. Les conditions de traitement des futures données devront être validées avant l’ouverture du service.</p>
        </section>
      </main>
      <footer className="border-t border-slate-200 bg-white px-6 py-8 text-center text-sm text-slate-600">AI-Declared — version de travail non commerciale. Non certification officielle.</footer>
    </>
  );
}
