import { NextRequest, NextResponse } from "next/server";
import { getServerSupabase } from "@/lib/supabase";
import type { LeaderboardEntry } from "@/lib/types";

const DEMO_ENTRIES: LeaderboardEntry[] = [
  { id: "demo-1", nickname: "Bin Boss", score: 555, createdAt: "2026-12-23T00:00:00.000Z" },
  { id: "demo-2", nickname: "Snack Bandit", score: 430, createdAt: "2026-12-23T00:01:00.000Z" },
];

function cleanNickname(value: unknown) {
  if (typeof value !== "string") return "";
  return value
    .normalize("NFKC")
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 24);
}

async function findGame() {
  const supabase = getServerSupabase();
  const slug = process.env.GAME_SLUG ?? "reannillion-2026";
  const { data, error } = await supabase
    .from("game_days")
    .select("id")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (error || !data) throw new Error("The active game could not be found.");
  return { supabase, gameId: data.id };
}

function mapEntry(row: { id: string; nickname: string; score: number; created_at: string }): LeaderboardEntry {
  return {
    id: row.id,
    nickname: row.nickname,
    score: row.score,
    createdAt: row.created_at,
  };
}

export async function GET(request: NextRequest) {
  const fullLeaderboard = request.nextUrl.searchParams.get("full") === "1";

  if (process.env.DEMO_MODE === "true") {
    return NextResponse.json({ entries: DEMO_ENTRIES });
  }

  try {
    const { supabase, gameId } = await findGame();
    let query = supabase
      .from("leaderboard_entries")
      .select("id, nickname, score, created_at")
      .eq("game_day_id", gameId)
      .order("score", { ascending: false })
      .order("created_at", { ascending: true });

    if (!fullLeaderboard) query = query.limit(25);

    const { data, error } = await query;

    if (error) throw error;
    return NextResponse.json({ entries: (data ?? []).map(mapEntry) });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "The leaderboard could not be loaded." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { nickname?: unknown; score?: unknown };
    const nickname = cleanNickname(body.nickname);
    const score = Number(body.score);

    if (!nickname || !Number.isInteger(score) || score < 0 || score > 700) {
      return NextResponse.json({ error: "Enter a nickname and a valid completed score." }, { status: 400 });
    }

    if (process.env.DEMO_MODE === "true") {
      const entry: LeaderboardEntry = {
        id: "demo-new",
        nickname,
        score,
        createdAt: new Date().toISOString(),
      };
      const entries = [entry, ...DEMO_ENTRIES]
        .sort((a, b) => b.score - a.score || a.createdAt.localeCompare(b.createdAt))
        .slice(0, 25);
      return NextResponse.json({ entry, entries }, { status: 201 });
    }

    const { supabase, gameId } = await findGame();
    const { data, error } = await supabase
      .from("leaderboard_entries")
      .insert({ game_day_id: gameId, nickname, score })
      .select("id, nickname, score, created_at")
      .single();

    if (error || !data) throw error ?? new Error("The score was not saved.");
    return NextResponse.json({ entry: mapEntry(data) }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "The score could not be added to the leaderboard." }, { status: 500 });
  }
}
