// Adapté du composant Certif-Scope, branche refonte/conserver-site-existant-20261114.
"use client";

import Link from "next/link";
import Image from "next/image";
import { FR_HOME_COPY, type HomeContent } from "./home-copy";

function HeroVisual({ copy }: { copy: HomeContent }) {
  return (
    <div className="relative mx-auto max-w-[500px] rounded-xl border border-[#243E5A]/15 bg-white p-8 text-left shadow-xl">
      <div className="border-b-2 border-[#243E5A] pb-4">
        <Image src="/logo.png" alt="AI Declared" width={1092} height={371} className="h-auto w-40" />
        <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">Maquette — non délivrée</p>
      </div>
      <h2 className="mt-6 text-2xl font-bold text-[#243E5A]">Déclaration de transparence IA</h2>
      <p className="mt-2 text-sm text-slate-600">{copy.featuresEyebrow}</p>
      <ol className="mt-6 space-y-4">
        {copy.features.map(item => <li key={item.id} className="border-b border-slate-200 pb-3 text-sm text-slate-700"><span className="mr-3 font-bold text-[#243E5A]">{item.id}</span>{item.title}</li>)}
      </ol>
      <p className="mt-6 text-xs text-slate-500">Document illustratif. Non certification officielle.</p>
    </div>
  );
}

export default function Hero({ copy = FR_HOME_COPY }: { copy?: HomeContent }) {
  return (
    <section
      id="hero"
      itemScope
      itemType="https://schema.org/WebPage"
      className="relative overflow-hidden bg-[#F8FAFC]"
    >
      <span className="sr-only" itemProp="alternativeHeadline">
        {copy.alternativeHeadline}
      </span>

      <div className="mx-auto max-w-7xl px-6 pb-14 pt-8 md:px-8 md:pb-20 md:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:gap-14">
          <div className="text-center lg:text-left">
            <span className="inline-flex rounded-full border border-[#243E5A]/15 bg-white px-4 py-2 text-xs font-semibold text-[#243E5A]">AI Act · Projet documentaire</span>

            <h1
              itemProp="headline"
              className="hero-reveal mx-auto mt-5 max-w-4xl text-3xl font-extrabold leading-tight text-[#243E5A] [animation-delay:120ms] md:text-5xl lg:mx-0 lg:text-5xl"
            >
              {copy.hero}
              <br />
              {copy.heroSecond}
            </h1>

            <p
              itemProp="description"
              className="hero-reveal mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#243E5A]/80 [animation-delay:220ms] md:text-lg lg:mx-0"
            >
              {copy.description}
            </p>

            <div className="hero-reveal mt-8 flex flex-col items-center justify-center gap-3 [animation-delay:320ms] sm:flex-row lg:justify-start">
              <Link
                href={copy.links.generate}
                aria-label={copy.generate.replace(/89\s*€/g, "89\u00a0€")}
                className="inline-flex min-h-[56px] w-full items-center justify-center rounded-lg bg-[#243E5A] px-8 py-4 text-base font-semibold text-white shadow-[0_12px_30px_rgba(95,134,179,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#243E5A] hover:shadow-[0_18px_36px_rgba(36,62,90,0.18)] focus:outline-none focus:ring-2 focus:ring-[#243E5A] focus:ring-offset-2 sm:w-auto md:px-10"
              >
                {copy.generate.replace(/89\s*€/g, "89\u00a0€")}
              </Link>

              <a
                href={copy.links.sample}
                aria-label={copy.sample}
                className="inline-flex min-h-[56px] w-full items-center justify-center rounded-lg border border-[#243E5A]/20 bg-white px-8 py-4 text-base font-semibold text-[#243E5A] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#243E5A] hover:bg-[#243E5A] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#243E5A] focus:ring-offset-2 sm:w-auto"
              >
                {copy.sample}
              </a>
            </div>

            <div className="hero-scale mt-8 lg:hidden">
              <HeroVisual copy={copy} />
            </div>

            <div className="hero-reveal mt-7 flex flex-wrap items-center justify-center gap-3 [animation-delay:420ms] lg:justify-start">
              {copy.badges.map((item) => (
                <span
                  key={item}
                  className="border-[#243E5A]/12 rounded-lg border bg-white px-4 py-2 text-xs font-semibold text-[#243E5A] shadow-sm md:text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-scale relative hidden lg:block lg:pl-4">
            <HeroVisual copy={copy} />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes revealUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes revealScale {
          from {
            opacity: 0;
            transform: translateY(18px) scale(0.985);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .hero-reveal {
          opacity: 0;
          animation: revealUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .hero-scale {
          opacity: 0;
          animation: revealScale 0.95s cubic-bezier(0.22, 1, 0.36, 1) 0.18s
            forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-reveal,
          .hero-scale {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
