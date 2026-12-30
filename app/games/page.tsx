import Link from "next/link";
import type { Metadata } from "next";
import { AdultGamesToggle } from "@/components/adult-games-toggle";
import { GameCard } from "@/components/game-card";
import { getAllCategories, searchGames, sortGamesByNewest } from "@/lib/games";

export const metadata: Metadata = {
  title: "Browse Games",
  description:
    "Browse the full Threej Games catalog by title and category. Find free browser puzzle, racing, arcade, strategy, and board games.",
  alternates: {
    canonical: "/games",
  },
};

type GamesPageProps = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    sort?: string;
    adult?: string;
  }>;
};

export default async function GamesPage({ searchParams }: GamesPageProps) {
  const { q, category, sort, adult } = await searchParams;
  const showAdult = adult === "show";
  const filteredGames = searchGames(q, category).filter((game) => showAdult || !game.ageRating);
  const games = sort === "newest" ? sortGamesByNewest(filteredGames) : filteredGames;
  const categories = getAllCategories();
  const query = q?.trim() ?? "";
  const hasFilters = Boolean(query || category || sort === "newest" || showAdult);

  const catalogHref = (nextShowAdult: boolean) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (category) params.set("category", category);
    if (sort === "newest") params.set("sort", "newest");
    if (nextShowAdult) params.set("adult", "show");
    const query = params.toString();
    return query ? `/games?${query}` : "/games";
  };

  return (
    <main className="mx-auto max-w-[1500px]">
      <section className="relative overflow-hidden rounded-[1.75rem] border border-cyan-300/15 bg-[radial-gradient(circle_at_88%_8%,rgba(34,211,238,0.18),transparent_28%),linear-gradient(135deg,rgba(15,23,42,0.96),rgba(2,6,23,0.98))] px-5 py-6 shadow-2xl shadow-black/25 sm:px-8 sm:py-8">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-cyan-300/10" />
        <div className="relative">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-cyan-300">Game library</p>
              <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">Find your next game</h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                Search by title, category, or gameplay style across the Threej catalog.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-950/55 px-4 py-3 text-right">
              <div className="text-2xl font-black text-white">{games.length}</div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">matching games</div>
            </div>
          </div>

          <form className="mt-7 grid gap-3 lg:grid-cols-[minmax(0,1fr)_190px_170px_auto]">
            {showAdult ? <input type="hidden" name="adult" value="show" /> : null}
            <label className="group flex min-h-12 items-center gap-3 rounded-2xl border border-slate-700 bg-slate-950/70 px-4 transition focus-within:border-cyan-300/70 focus-within:ring-4 focus-within:ring-cyan-300/10">
              <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-none stroke-slate-500 stroke-2" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m16 16 5 5" strokeLinecap="round" />
              </svg>
              <input
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                type="search"
                name="q"
                defaultValue={q}
                placeholder="Search games, genres, tags..."
                aria-label="Search games"
              />
            </label>
            <select
              className="min-h-12 rounded-2xl border border-slate-700 bg-slate-950/70 px-4 text-sm text-slate-200 outline-none transition focus:border-cyan-300/70 focus:ring-4 focus:ring-cyan-300/10"
              name="category"
              defaultValue={category ?? ""}
              aria-label="Filter by category"
            >
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <select
              className="min-h-12 rounded-2xl border border-slate-700 bg-slate-950/70 px-4 text-sm text-slate-200 outline-none transition focus:border-cyan-300/70 focus:ring-4 focus:ring-cyan-300/10"
              name="sort"
              defaultValue={sort === "newest" ? "newest" : ""}
              aria-label="Sort games"
            >
              <option value="">Catalog order</option>
              <option value="newest">Newest first</option>
            </select>
            <button className="btn btn-primary min-h-12 rounded-2xl px-6" type="submit">
              Search
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              {query ? <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-cyan-200">&quot;{query}&quot;</span> : null}
              {category ? <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5">{category}</span> : null}
              {sort === "newest" ? <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5">Newest first</span> : null}
              {showAdult ? <span className="rounded-full border border-red-400/30 bg-red-950/70 px-3 py-1.5 text-red-200">18+ included</span> : null}
              {!hasFilters ? <span>All games, ready to play.</span> : null}
            </div>
            <div className="flex items-center gap-2">
              <AdultGamesToggle
                showAdult={showAdult}
                showHref={catalogHref(true)}
                hideHref={catalogHref(false)}
              />
              {hasFilters ? (
                <Link href="/games" className="rounded-full border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-cyan-300/50 hover:text-white">
                  Clear filters
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6">
        {games.length === 0 ? (
          <div className="card relative overflow-hidden p-8 text-center sm:p-12">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10 text-2xl text-cyan-200">?</div>
            <h2 className="mt-5 text-xl font-bold text-white">No games match that search</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
              Try a broader title, category, or gameplay tag. There are plenty more games in the catalog.
            </p>
            <Link href="/games" className="btn btn-secondary mt-5">
              Show all games
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {games.map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
