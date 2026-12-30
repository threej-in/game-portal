import { NextResponse } from "next/server";
import { getAllGames } from "@/lib/games";
import { readPlayStats, sortGamesByPopularity } from "@/lib/play-stats";

export const dynamic = "force-dynamic";

export async function GET() {
  const stats = await readPlayStats();
  const games = sortGamesByPopularity(
    getAllGames().filter((game) => !game.ageRating),
    stats,
  )
    .map((game) => ({
      slug: game.slug,
      title: game.title,
      coverImage: game.coverImage,
      shortDescription: game.shortDescription,
      categories: game.categories,
      mobile: game.mobile,
      playUrl: `/play/${game.slug}`,
    }));

  return NextResponse.json({ games });
}
