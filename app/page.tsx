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
      <main id="main-content">
        <Hero />
        <UseCaseDecisionTable />
        <Features />
        <HowItWorks />
        <section id="reglementation" className="mx-auto max-w-7xl px-6 py-12">
          <h2 className="text-3xl font-extrabold text-[#243E5A]">Un cadre européen, des obligations qui dépendent de votre usage</h2>
          <p className="mt-4 max-w-3xl text-slate-700">Le règlement européen sur l’intelligence artificielle distingue notamment les rôles, les types de systèmes et les situations d’usage. Le diagnostic présente les situations à examiner dans le périmètre initial du service.</p>
          <a href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj" className="mt-5 inline-block font-semibold text-[#243E5A] underline">Consulter le texte officiel</a><a href="/fr/reglementation" className="ml-4 inline-block font-semibold text-[#243E5A] underline">Comprendre le cadre réglementaire</a>
        </section>
        <section id="diagnostic" className="bg-[#F8FAFC] py-12">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-3xl font-extrabold text-[#243E5A]">Diagnostic gratuit — en préparation</h2>
            <p className="mt-4 text-slate-700">Le prototype vous propose un questionnaire conditionnel sur votre rôle, votre système et son contexte d’utilisation. Aucun résultat réglementaire définitif n’est délivré dans cette version.</p>
            <a href="/fr/diagnostic" className="mt-5 inline-block rounded-lg bg-[#243E5A] px-5 py-3 font-semibold text-white">Essayer le questionnaire — prototype</a>
          </div>
        </section>
        <section id="document" className="mx-auto max-w-5xl px-6 py-12">
          <h2 className="text-3xl font-extrabold text-[#243E5A]">Découvrez la déclaration</h2>
          <p className="mt-3 text-sm text-slate-600">Spécimen généré par le gabarit actuel — exemple non valable.</p>
          <a href="/api/demo/sample" className="mt-4 inline-block font-semibold text-[#243E5A] underline">Voir le spécimen imprimable</a>
          <div className="mt-6 rounded-xl border border-slate-200 p-6">
            {FR_HOME_COPY.features.map(item => <article key={item.id} className="border-b border-slate-200 py-4 last:border-0"><h3 className="font-semibold text-[#243E5A]">{item.id} — {item.title}</h3><p className="mt-2 text-sm text-slate-600">{item.text}</p></article>)}
          </div>
        </section>
        <section id="tarifs" className="bg-[#F8FAFC] py-12">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-center text-3xl font-extrabold text-[#243E5A]">Offres envisagées</h2>
            <p className="mt-3 text-center text-slate-600">Tarifs et périmètre à valider. Aucun achat possible.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <article className="rounded-2xl border border-slate-200 bg-white p-7"><h3 className="text-xl font-bold text-[#243E5A]">Déclaration de transparence IA</h3><p className="mt-3 text-slate-600">Produit prioritaire : documentation des usages, obligations à examiner et mesures de transparence.</p><p className="mt-5 text-sm font-semibold text-[#243E5A]">En préparation</p></article>
              <article className="rounded-2xl border border-slate-200 bg-white p-7"><h3 className="text-xl font-bold text-[#243E5A]">Registre des usages IA</h3><p className="mt-3 text-slate-600">Produit ultérieur : inventaire des systèmes et documentation des responsabilités.</p><p className="mt-5 text-sm font-semibold text-[#243E5A]">À étudier</p></article>
            </div>
          </div>
        </section>
        <FAQ />
        <FinalCTA copy={FR_HOME_COPY} />
        <section className="mx-auto max-w-5xl px-6 py-10 text-sm text-slate-600">
          <h2 id="verification" className="text-lg font-bold text-[#243E5A]">Vérification des documents</h2><p className="mt-2">Le mécanisme de vérification par QR et empreinte du PDF est en démonstration locale. Aucun document commercial n’est délivré.</p>
          <a href="/verification" className="mt-2 inline-block font-semibold underline">Essayer la page de vérification</a><h2 id="confidentialite" className="mt-6 text-lg font-bold text-[#243E5A]">Confidentialité</h2><p className="mt-2">Le diagnostic gratuit conserve les réponses en mémoire de l’écran. La génération de PDF fictifs en mode local transmet les données au serveur de test uniquement sur demande explicite ; aucun paiement ni génération commerciale n’est actif. Les conditions de traitement des futures données devront être validées avant l’ouverture du service.</p>
        </section>
      </main>
    </>
  );
}
