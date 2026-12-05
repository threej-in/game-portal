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
    <main>
      <section className="card p-6">
        <h1 className="text-3xl font-bold text-slate-100">Browse Games</h1>
        <form className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(16rem,1fr)_auto_auto_auto]">
          {showAdult ? <input type="hidden" name="adult" value="show" /> : null}
          <input
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-100 outline-none focus:border-blue-500"
            type="text"
            name="q"
            defaultValue={q}
            placeholder="Search title, tags, description..."
          />
          <select
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-100 outline-none focus:border-blue-500"
            name="category"
            defaultValue={category ?? ""}
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <select
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-100 outline-none focus:border-blue-500"
            name="sort"
            defaultValue={sort === "newest" ? "newest" : ""}
          >
            <option value="">Catalog order</option>
            <option value="newest">Newest first</option>
          </select>
          <button className="btn btn-primary" type="submit">
            Filter
          </button>
        </form>
        <div className="mt-3 flex justify-end">
          <AdultGamesToggle
            showAdult={showAdult}
            showHref={catalogHref(true)}
            hideHref={catalogHref(false)}
          />
        </div>
      </section>

      <section className="mt-6">
        {games.length === 0 ? (
          <div className="card p-6">
            <p className="text-slate-300">No games found for the current filters.</p>
            <Link href="/games" className="mt-3 inline-flex text-sm font-semibold text-blue-400">
              Reset filters
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {games.map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
