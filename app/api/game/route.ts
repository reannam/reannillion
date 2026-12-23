import { NextResponse } from "next/server";
import { demoGame } from "@/lib/demo";
import { getServerSupabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  if (process.env.DEMO_MODE === "true") {
    return NextResponse.json(demoGame);
  }

  try {
    const supabase = getServerSupabase();
    const slug = process.env.GAME_SLUG ?? "reannillion-2026";

    const { data: game, error: gameError } = await supabase
      .from("game_days")
      .select("id, title, intro")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();

    if (gameError) throw gameError;

    if (!game) {
      return NextResponse.json(
        { error: "This Reannillion is not published yet." },
        { status: 404 },
      );
    }

    const { data: questions, error: questionsError } = await supabase
      .from("questions")
      .select("id, position, prompt, category")
      .eq("game_day_id", game.id)
      .order("position");

    if (questionsError) throw questionsError;

    return NextResponse.json({
      title: game.title,
      intro: game.intro,
      questions: questions ?? [],
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Reannillion could not reach the stars. Check the server setup." },
      { status: 500 },
    );
  }
}
