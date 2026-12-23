import { NextResponse } from "next/server";
import { demoGame } from "@/lib/demo";
import { tierForScore } from "@/lib/scoring";
import { getServerSupabase } from "@/lib/supabase";
import type { AnswerKeyQuestion } from "@/lib/types";

export const dynamic = "force-dynamic";

const DEMO_ANSWERS = [
  { canonicalAnswer: "Obvious answer", aliases: ["the obvious answer"], score: 10, tier: "Obvious", funFact: null },
  { canonicalAnswer: "Too-clever answer", aliases: ["too clever answer"], score: 15, tier: "Too clever", funFact: "Answer-specific facts appear here too." },
  { canonicalAnswer: "One in a Reannillion", aliases: ["one in a million"], score: 100, tier: "One in a Reannillion", funFact: null },
];

export async function GET() {
  if (process.env.DEMO_MODE === "true") {
    const questions: AnswerKeyQuestion[] = demoGame.questions.map((question) => ({
      ...question,
      answers: DEMO_ANSWERS,
    }));
    return NextResponse.json({ questions });
  }

  try {
    const supabase = getServerSupabase();
    const slug = process.env.GAME_SLUG ?? "reannillion-2026";
    const { data: game, error: gameError } = await supabase
      .from("game_days")
      .select("id")
      .eq("slug", slug)
      .eq("published", true)
      .single();

    if (gameError || !game) {
      return NextResponse.json({ error: "The active game could not be found." }, { status: 404 });
    }

    const { data: questions, error: questionsError } = await supabase
      .from("questions")
      .select("id, position, prompt")
      .eq("game_day_id", game.id)
      .order("position");

    if (questionsError) throw questionsError;
    const questionIds = (questions ?? []).map((question) => question.id);
    if (questionIds.length === 0) return NextResponse.json({ questions: [] });

    const { data: answers, error: answersError } = await supabase
      .from("answers")
      .select("question_id, canonical_answer, aliases, rarity_score, fun_fact")
      .in("question_id", questionIds)
      .order("rarity_score")
      .order("canonical_answer");

    if (answersError) throw answersError;

    const payload: AnswerKeyQuestion[] = (questions ?? []).map((question) => ({
      id: question.id,
      position: question.position,
      prompt: question.prompt,
      answers: (answers ?? [])
        .filter((answer) => answer.question_id === question.id)
        .map((answer) => ({
          canonicalAnswer: answer.canonical_answer,
          aliases: answer.aliases ?? [],
          score: answer.rarity_score,
          tier: tierForScore(answer.rarity_score),
          funFact: answer.fun_fact,
        })),
    }));

    return NextResponse.json({ questions: payload });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "The correct answers could not be loaded." }, { status: 500 });
  }
}
