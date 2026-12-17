// Adapté du composant Certif-Scope, branche refonte/conserver-site-existant-20261114.
import Link from "next/link";
import { FR_HOME_COPY, type HomeContent } from "./home-copy";

function DecisionList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border-[#243E5A]/12 rounded-lg border bg-white p-5 shadow-sm md:p-6">
      <h3 className="text-xl font-extrabold text-[#243E5A]">{title}</h3>

      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-3 text-sm leading-relaxed text-[#243E5A]/80 md:text-base"
          >
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#5F86B3]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function UseCaseDecisionTable({
  copy = FR_HOME_COPY,
}: {
  copy?: HomeContent;
}) {
  return (
    <section
      id="cas-adaptes"
      aria-labelledby="cas-adaptes-title"
      className="bg-white py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#243E5A]/70 md:text-sm">
            {copy.decisionEyebrow}
          </p>

          <h2
            id="cas-adaptes-title"
            className="mt-4 text-3xl font-extrabold leading-tight text-[#243E5A] md:text-4xl"
          >
            {copy.suited}
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#243E5A]/80 md:text-lg">
            {copy.suitedIntro}
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <DecisionList title={copy.confirm} items={copy.suitable} />
          <DecisionList title={copy.unsuitable} items={copy.exclusions} />
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={copy.links.generate}
            className="inline-flex min-h-[54px] w-full items-center justify-center rounded-lg bg-[#243E5A] px-7 py-3 text-base font-semibold text-white shadow-[0_12px_30px_rgba(95,134,179,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#243E5A] focus:outline-none focus:ring-2 focus:ring-[#243E5A] focus:ring-offset-2 sm:w-auto"
          >
            {copy.generate.replace(/89\s*€/g, "89\u00a0€")}
          </Link>

          <a
            href={copy.links.sample}
            className="inline-flex min-h-[54px] w-full items-center justify-center rounded-lg border border-[#243E5A]/20 bg-white px-7 py-3 text-base font-semibold text-[#243E5A] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#243E5A] hover:bg-[#243E5A] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#243E5A] focus:ring-offset-2 sm:w-auto"
          >
            {copy.sample}
          </a>
        </div>
      </div>
    </section>
  );
}
