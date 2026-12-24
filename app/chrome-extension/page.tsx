import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { chromeExtensionWebStoreUrl } from "@/lib/chrome-extension";
import { getAllGames } from "@/lib/games";

export const metadata: Metadata = {
  title: "Chrome Extension",
  description:
    "Install the Threej Games Chrome extension to search, favorite, and launch browser games from your toolbar.",
  alternates: {
    canonical: "/chrome-extension",
  },
};

export default function ChromeExtensionPage() {
  const gameCount = getAllGames().length;

  return (
    <main className="mx-auto max-w-5xl">
      <section className="overflow-hidden rounded-3xl border border-cyan-300/20 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.18),transparent_42%),linear-gradient(135deg,rgba(15,23,42,0.96),rgba(2,6,23,0.98))] p-6 shadow-2xl shadow-black/30 sm:p-10">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_0.8fr]">
          <div>
            <div className="flex items-center gap-4">
              <Image
                src="/chrome-extension/icon-128.png"
                alt="Threej Games extension icon"
                width={72}
                height={72}
                className="rounded-2xl shadow-xl shadow-cyan-950/40"
                priority
              />
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-300">Chrome extension</p>
            </div>
            <h1 className="mt-6 text-3xl font-black tracking-tight text-white sm:text-5xl">
              Your game catalog, one click away.
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Browse the live Threej catalog, search by category, save favorites, reopen recent games, and launch a random title directly from Chrome.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={chromeExtensionWebStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-cyan-300"
              >
                Add to Chrome
              </a>
              <Link
                href="/"
                className="rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-bold text-slate-200 transition hover:border-slate-500 hover:text-white"
              >
                Browse games
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            {["Live catalog", "Fast search", "Favorites", "Recent games", "Random launch", "Adult filter"].map((feature) => (
              <div key={feature} className="rounded-2xl border border-slate-700/70 bg-slate-950/65 px-4 py-5 font-semibold text-slate-200 shadow-lg shadow-black/20">
                <span className="mb-3 block h-2 w-8 rounded-full bg-cyan-400" />
                {feature}
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter gameCount={gameCount} />
    </main>
  );
}
