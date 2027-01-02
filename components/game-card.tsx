import Image from "next/image";
import Link from "next/link";
import type { Game } from "@/lib/games";

type GameCardProps = {
  game: Game;
};

export function GameCard({ game }: GameCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/75 shadow-xl shadow-black/15 transition duration-200 hover:-translate-y-1 hover:border-cyan-300/35 hover:shadow-cyan-950/20">
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
        <Image
          src={game.coverImage}
          alt={`${game.title} cover`}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={game.coverFit === "contain" ? "object-contain p-4 transition duration-300 group-hover:scale-105" : "object-fill transition duration-300 group-hover:scale-105"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {game.categories.slice(0, 2).map((category) => (
            <span key={category} className="rounded-full border border-white/15 bg-slate-950/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-200 backdrop-blur">
              {category}
            </span>
          ))}
        </div>
        {game.ageRating ? (
          <span className="absolute right-3 top-3 rounded-full border border-red-300/70 bg-red-950/90 px-2.5 py-1 text-[10px] font-bold text-red-50">
            {game.ageRating}
          </span>
        ) : null}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold text-white">{game.title}</h3>
            <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 text-slate-400">{game.shortDescription}</p>
          </div>
          <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${game.mobile ? "bg-cyan-400/10 text-cyan-200" : "bg-amber-400/10 text-amber-200"}`}>
            {game.mobile ? "Mobile" : "Desktop"}
          </span>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <Link
            className="btn btn-primary flex-1"
            href={game.ageRating ? `/game/${game.slug}` : `/play/${game.slug}`}
            target={game.openInNewTab ? "_blank" : undefined}
            rel={game.openInNewTab ? "noreferrer" : undefined}
          >
            {game.ageRating ? "Age warning" : "Play now"}
          </Link>
          <Link className="btn btn-secondary px-3" href={`/game/${game.slug}`} aria-label={`View details for ${game.title}`}>
            Info
          </Link>
        </div>
      </div>
    </article>
  );
}
