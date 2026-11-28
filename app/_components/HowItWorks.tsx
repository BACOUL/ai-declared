// Adapté du composant Certif-Scope, branche refonte/conserver-site-existant-20261114.
import Link from "next/link";
import { FR_HOME_COPY, type HomeContent } from "./home-copy";

export default function HowItWorks({
  copy = FR_HOME_COPY,
}: {
  copy?: HomeContent;
}) {
  return (
    <section id="how-it-works" className="bg-[#F8FAFC] py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <h2 className="text-center text-3xl font-extrabold text-[#243E5A] md:text-4xl">
          {copy.stepsTitle}
        </h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {copy.steps.map((step) => (
            <li
              key={step.id}
              className="rounded-[26px] border border-[#243E5A]/10 bg-white p-6 md:p-7"
            >
              <span className="text-sm font-bold text-[#243E5A]">
                {step.id}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-[#243E5A]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-8 text-center">
          <Link
            href={copy.links.generate}
            className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#243E5A] px-7 py-3 font-semibold text-white transition hover:bg-[#1C3047]"
          >
            {copy.prepare}
          </Link>
        </div>
      </div>
    </section>
  );
}
