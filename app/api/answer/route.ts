import { NextRequest, NextResponse } from "next/server";
import { normalizeAnswer, tierForScore } from "@/lib/scoring";
import { getServerSupabase } from "@/lib/supabase";

type AnswerRow = {
  canonical_answer: string;
  aliases: string[] | null;
  rarity_score: number;
  fun_fact: string | null;
};

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { questionId?: string; answer?: string };
    const questionId = body.questionId;
    const submitted = body.answer?.slice(0, 120).trim() ?? "";

    if (!questionId || !submitted) {
      return NextResponse.json({ error: "An answer is required." }, { status: 400 });
    }

    if (process.env.DEMO_MODE === "true") {
      const demoLevels = [10, 15, 30, 60, 85, 100] as const;
      const score = demoLevels[normalizeAnswer(submitted).length % demoLevels.length];
      return NextResponse.json({
        accepted: true,
        canonicalAnswer: submitted,
        score,
        tier: tierForScore(score),
        funFact: score === 15 ? "Demo fact: this is where an answer-specific Reanna story will appear." : null,
      });
    }

    const supabase = getServerSupabase();
    const { data, error } = await supabase
      .from("answers")
      .select("canonical_answer, aliases, rarity_score, fun_fact")
      .eq("question_id", questionId);

    if (error) throw error;

    const normalized = normalizeAnswer(submitted);
    const match = (data as AnswerRow[] | null)?.find((candidate) =>
      [candidate.canonical_answer, ...(candidate.aliases ?? [])]
        .map(normalizeAnswer)
        .includes(normalized),
    );

    if (!match) {
      return NextResponse.json({
        accepted: false,
        canonicalAnswer: null,
        score: 0,
        tier: tierForScore(0),
        funFact: null,
      });
    }

    return NextResponse.json({
      accepted: true,
      canonicalAnswer: match.canonical_answer,
      score: match.rarity_score,
      tier: tierForScore(match.rarity_score),
      funFact: match.fun_fact,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "That answer could not be checked." }, { status: 500 });
  }
}
