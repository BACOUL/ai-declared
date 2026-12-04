import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "./_components/SiteHeader";
import SiteFooter from "./_components/SiteFooter";

export const metadata: Metadata = {
  title: "AI-Declared — Documentation des usages IA en entreprise",
  description: "Projet de dossier de transparence IA et de diagnostic guidé.",
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body className="min-h-screen bg-white font-sans text-slate-800 antialiased"><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-[#243E5A] focus:shadow-lg">Aller au contenu principal</a><SiteHeader />{children}<SiteFooter /></body></html>;
}
