import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { AdultGamesToggle } from "@/components/adult-games-toggle";
import { ChromeExtensionPrompt } from "@/components/chrome-extension-prompt";
import { HomeFab } from "@/components/home-fab";
import { SiteFooter } from "@/components/site-footer";
import { chromeExtensionWebStoreUrl } from "@/lib/chrome-extension";
import { getAllCategories, getAllGames, sortGamesByNewest } from "@/lib/games";
import { getMostPlayedGameSlug, readPlayStats, sortGamesByPopularity } from "@/lib/play-stats";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Free Browser Games",
  description:
    "Play free browser games on Threej Games. Discover open-source arcade, puzzle, racing, strategy, and board games that launch instantly in your browser.",
  alternates: {
    canonical: "/",
  },
};

type HomePageProps = {
  searchParams: Promise<{
    sort?: string;
    adult?: string;
    category?: string;
  }>;
};

export default async function Home({ searchParams }: HomePageProps) {
  const { sort, adult, category } = await searchParams;
  const [stats, mostPlayedSlug] = await Promise.all([readPlayStats(), getMostPlayedGameSlug()]);
  const allGames = getAllGames();
  const categories = getAllCategories();
  const sortMode = sort === "newest" ? "newest" : "popular";
  const showAdult = adult === "show";
  const activeCategory = category && categories.includes(category) ? category : "";
  const orderedGames = sortMode === "newest" ? sortGamesByNewest(allGames) : sortGamesByPopularity(allGames, stats);
  const games = orderedGames.filter(
    (game) => (showAdult || !game.ageRating) && (!activeCategory || game.categories.includes(activeCategory)),
  );

  const catalogHref = (
    nextSort: "popular" | "newest",
    nextShowAdult: boolean,
    nextCategory = activeCategory,
  ) => {
    const params = new URLSearchParams();
    if (nextSort === "newest") params.set("sort", "newest");
    if (nextShowAdult) params.set("adult", "show");
    if (nextCategory) params.set("category", nextCategory);
    const query = params.toString();
    return query ? `/?${query}` : "/";
  };

  return (
    <main>
      <section aria-label="Catalog controls" className="flex flex-wrap items-center justify-between gap-2 px-2 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-full border border-slate-700/80 bg-slate-950/80 p-1 shadow-lg shadow-black/20 backdrop-blur">
            <span className="px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Sort</span>
            <Link
              href={catalogHref("popular", showAdult)}
              aria-current={sortMode === "popular" ? "page" : undefined}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                sortMode === "popular" ? "bg-cyan-400 text-slate-950" : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              Most played
            </Link>
            <Link
              href={catalogHref("newest", showAdult)}
              aria-current={sortMode === "newest" ? "page" : undefined}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                sortMode === "newest" ? "bg-cyan-400 text-slate-950" : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              Newest
            </Link>
          </div>
          <form className="inline-flex items-center rounded-full border border-slate-700/80 bg-slate-950/80 p-1 shadow-lg shadow-black/20 backdrop-blur">
            {sortMode === "newest" ? <input type="hidden" name="sort" value="newest" /> : null}
            {showAdult ? <input type="hidden" name="adult" value="show" /> : null}
            <label htmlFor="home-category" className="sr-only">
              Filter games by category
            </label>
            <select
              id="home-category"
              name="category"
              defaultValue={activeCategory}
              className="max-w-40 rounded-full bg-transparent px-3 py-1.5 text-xs font-semibold text-slate-200 outline-none focus:bg-slate-900 sm:max-w-52"
            >
              <option value="" className="bg-slate-950">All categories</option>
              {categories.map((item) => (
                <option key={item} value={item} className="bg-slate-950">
                  {item}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="rounded-full bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-100 transition hover:bg-cyan-400 hover:text-slate-950"
            >
              Filter
            </button>
          </form>
        </div>
        <AdultGamesToggle
          showAdult={showAdult}
          showHref={catalogHref(sortMode, true)}
          hideHref={catalogHref(sortMode, false)}
        />
      </section>
      <section aria-label="Game catalog">
        {games.length === 0 ? (
          <div className="mx-2 rounded-2xl border border-slate-800 bg-slate-950/70 px-5 py-8 text-center">
            <p className="text-sm text-slate-300">No visible games match this category.</p>
            <Link href={catalogHref(sortMode, showAdult, "")} className="mt-3 inline-flex text-sm font-semibold text-cyan-300 hover:text-cyan-200">
              Show all categories
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5 xl:grid-cols-6">
            {games.map((game) => (
            <article
              key={game.slug}
              className="group relative aspect-[4/5] overflow-hidden rounded-lg border border-slate-800 bg-slate-900 shadow-lg shadow-black/30 transition duration-200 hover:shadow-2xl hover:shadow-black/50"
            >
              <Link
                href={game.ageRating ? `/game/${game.slug}` : `/play/${game.slug}`}
                className="absolute inset-0 z-10"
                aria-label={game.ageRating ? `View age warning for ${game.title}` : `Play ${game.title}`}
                target={game.openInNewTab ? "_blank" : undefined}
                rel={game.openInNewTab ? "noreferrer" : undefined}
              />
              <Image
                src={game.coverImage}
                alt={game.title}
                fill
                unoptimized
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className={
                  game.coverFit === "contain"
                    ? "object-contain object-center p-4"
                    : "object-fill"
                }
                priority={game.slug === "diablo-js"}
              />
              <div className="absolute left-2 top-2 z-10">
                <div className="flex flex-col gap-2">
                  {game.slug === mostPlayedSlug ? (
                    <span className="rounded-full border border-fuchsia-300/70 bg-fuchsia-950/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-fuchsia-50 backdrop-blur">
                      Most Played
                    </span>
                  ) : null}
                  {game.ageRating ? (
                    <span className="rounded-full border border-red-300/70 bg-red-950/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-red-50 backdrop-blur">
                      {game.ageRating}
                    </span>
                  ) : null}
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide backdrop-blur ${
                      game.mobile
                        ? "border border-cyan-300/70 bg-cyan-950/90 text-cyan-50"
                        : "border border-amber-500/30 bg-amber-500/15 text-amber-100"
                    }`}
                  >
                    {game.mobile ? "Mobile" : "Desktop"}
                  </span>
                </div>
              </div>
              <Link
                href={`/game/${game.slug}`}
                aria-label={`View info for ${game.title}`}
                className="absolute right-2 top-2 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/15 bg-slate-950/70 text-white backdrop-blur transition hover:bg-slate-900"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 4.75a1.25 1.25 0 1 1-1.25 1.25A1.25 1.25 0 0 1 12 6.75Zm1.5 10.5h-3v-1.5h.75V11.5h-1V10h2.5v5.75h.75Z" />
                </svg>
              </Link>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-4 px-3 pb-3 text-base font-semibold text-white opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                {game.title}
              </div>
            </article>
            ))}
          </div>
        )}
      </section>
      <section aria-label="Game index" className="mt-6 border-t border-slate-800/70 px-3 py-4">
        <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Game index</h2>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-400">
          {games.map((game) => (
            <Link key={game.slug} href={`/game/${game.slug}`} className="hover:text-cyan-200">
              {game.title}
            </Link>
          ))}
        </div>
      </section>
      <SiteFooter gameCount={allGames.length} />
      <ChromeExtensionPrompt
        installHref={chromeExtensionWebStoreUrl}
        opensNewTab
      />
      <HomeFab />
    </main>
  );
}
