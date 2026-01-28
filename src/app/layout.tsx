import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Mario Jackson – B2B Revenue Platform",
  description:
    "A polished B2B SaaS experience for modern revenue teams, crafted for Mario Jackson.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-50`}
      >
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
          <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 pb-10 pt-6 sm:px-6 lg:px-8">
            <header className="flex items-center justify-between gap-4 rounded-2xl border border-white/5 bg-white/5 px-4 py-3 shadow-lg shadow-black/30 backdrop-blur sm:px-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-400 via-indigo-400 to-violet-500 shadow-md shadow-sky-500/40">
                  <span className="text-xs font-semibold tracking-tight text-slate-950">
                    MJ
                  </span>
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-semibold tracking-tight text-slate-50">
                    Mario Jackson
                  </p>
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-slate-400">
                    B2B SaaS Platform
                  </p>
                </div>
              </div>

              <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 sm:flex">
                <Link href="/" className="transition hover:text-sky-300">
                  Product
                </Link>
                <Link href="/metrics" className="transition hover:text-sky-300">
                  Metrics
                </Link>
                <Link href="/pricing" className="transition hover:text-sky-300">
                  Pricing
                </Link>
                <Link href="/stories" className="transition hover:text-sky-300">
                  Stories
                </Link>
              </nav>

              <div className="flex items-center gap-2">
                <Link
                  href="/auth/sign-in"
                  className="hidden rounded-full border border-white/10 px-3.5 py-1.5 text-xs font-medium text-slate-200 shadow-sm shadow-black/40 transition hover:border-sky-400/60 hover:text-sky-100 sm:inline-flex"
                >
                  Sign in
                </Link>
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 shadow-md shadow-sky-500/50 transition hover:brightness-105"
                >
                  Book demo
                  <span className="text-[10px] text-slate-900/80">
                    15 min
                  </span>
                </Link>
              </div>
            </header>

            <main className="mt-8 flex-1">{children}</main>

            <footer className="mt-10 border-t border-white/5 pt-4 text-xs text-slate-500">
              <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                <p className="text-[11px]">
                  © {new Date().getFullYear()} Mario Jackson. All rights
                  reserved.
                </p>
                <div className="flex gap-4 text-[11px]">
                  <button className="transition hover:text-sky-300">
                    Security
                  </button>
                  <button className="transition hover:text-sky-300">
                    Privacy
                  </button>
                  <button className="transition hover:text-sky-300">
                    Status
                  </button>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
