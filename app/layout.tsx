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
  return <html lang="fr"><body className="min-h-screen bg-white font-sans text-slate-800 antialiased"><SiteHeader />{children}<SiteFooter /></body></html>;
}
