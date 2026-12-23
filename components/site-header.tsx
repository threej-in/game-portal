"use client";

import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 mb-6 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
      <div className="flex items-center justify-between px-6 py-2 sm:px-8">
        <Link href="/" className="inline-flex" aria-label="3J home">
          <span className="inline-flex h-12 w-12 items-center justify-center bg-red-500 text-xl font-black text-white shadow-lg shadow-red-950/30">
            3J
          </span>
        </Link>
        <nav className="flex items-center gap-2 text-sm font-semibold text-slate-300">
          <Link href="/" className="bg-slate-900 px-4 py-2 text-white ring-1 ring-slate-800 transition hover:bg-slate-800">
            Play Games
          </Link>
        </nav>
      </div>
    </header>
  );
}
