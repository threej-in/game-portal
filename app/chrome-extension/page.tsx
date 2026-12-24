import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { getAllGames } from "@/lib/games";

const webStoreUrl = process.env.NEXT_PUBLIC_CHROME_EXTENSION_URL;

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
              {webStoreUrl ? (
                <a
                  href={webStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-cyan-300"
                >
                  Add to Chrome
                </a>
              ) : (
                <a
                  href="/downloads/threej-games-extension-v1.1.0.zip"
                  download
                  className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-cyan-300"
                >
                  Download extension
                </a>
              )}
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

      {!webStoreUrl ? (
        <section className="mt-6 rounded-2xl border border-amber-300/20 bg-amber-300/5 p-5 sm:p-7">
          <h2 className="text-lg font-black text-white">Install the downloaded package</h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Until the Chrome Web Store listing is configured, Chrome requires the extension to be loaded manually.
          </p>
          <ol className="mt-5 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
            <li className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"><strong className="text-cyan-300">1.</strong> Download and extract the ZIP file.</li>
            <li className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"><strong className="text-cyan-300">2.</strong> Open <code className="text-white">chrome://extensions</code>.</li>
            <li className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"><strong className="text-cyan-300">3.</strong> Enable Developer mode.</li>
            <li className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"><strong className="text-cyan-300">4.</strong> Choose Load unpacked and select the extracted folder.</li>
          </ol>
        </section>
      ) : null}

      <SiteFooter gameCount={gameCount} />
    </main>
  );
}
