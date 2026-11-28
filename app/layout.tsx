import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI-Declared — Documentation des usages IA en entreprise",
  description: "Projet de dossier de transparence IA et de diagnostic guidé.",
  robots: { index: false, follow: false },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body className="min-h-screen bg-white font-sans text-slate-800 antialiased">{children}</body></html>;
}
