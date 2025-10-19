import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Intranet Cocha",
  description: "Intranet corporativa inspirada en cocha.com",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="sticky top-0 z-30 border-b bg-white/80 dark:bg-black/40 backdrop-blur supports-[backdrop-filter]:bg-white/60">
          <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-semibold text-[color:var(--brand-secondary)]">
              <span className="inline-block h-2.5 w-2.5 rounded-full" style={{background: "var(--brand-accent)"}} />
              <span>Intranet Cocha</span>
            </Link>
            <nav className="flex items-center gap-6 text-sm text-[color:var(--brand-secondary)]">
              <Link href="/noticias" className="hover:underline">Noticias</Link>
              <Link href="/directorio" className="hover:underline">Directorio</Link>
              <Link href="/documentos" className="hover:underline">Documentos</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6 min-h-[calc(100dvh-7rem)]">
          {children}
        </main>
        <footer className="border-t">
          <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between text-sm text-[color:var(--muted)]">
            <span>© {new Date().getFullYear()} Cocha (demo)</span>
            <span>Hecho con Next.js</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
