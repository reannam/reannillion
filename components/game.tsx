"use client";

import Image from "next/image";
import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import type { AnswerResult, GameDay } from "@/lib/types";

type Phase = "loading" | "intro" | "question" | "reveal" | "results" | "error";

type PlayedAnswer = AnswerResult & {
  submitted: string;
  prompt: string;
};

const QUESTION_SECONDS = 25;
const RARITY_LEVELS = [
  { score: 10, label: "Obvious" },
  { score: 30, label: "Uncommon" },
  { score: 60, label: "Rare" },
  { score: 85, label: "Very rare" },
  { score: 100, label: "One in a Reannillion" },
] as const;

function RarityGuide({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`rarity-wrap ${compact ? "rarity-compact" : ""}`}>
      <p className="rarity-heading">Rarity scores</p>
      <div className="rarity-guide" aria-label="Rarity scores from obvious to one in a Reannillion">
        {RARITY_LEVELS.map((level) => (
          <div className={`rarity-level rarity-${level.score}`} key={level.score}>
            <strong>{level.score}</strong>
            <span>{level.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RaccoonMascot({ small = false }: { small?: boolean }) {
  return (
    <div className={`mascot-scene ${small ? "mascot-small" : ""}`} aria-hidden="true">
      <span className="orbit-snack snack-berry">🍓</span>
      <span className="orbit-snack snack-cookie">🍪</span>
      <span className="orbit-snack snack-star">★</span>
      <Image
        className="raccoon-art"
        src="/raccoon-astronaut.png"
        alt=""
        width={420}
        height={420}
        loading="eager"
      />
    </div>
  );
}

function RocketLaunch({ score, tier }: { score: number; tier: string }) {
  const allowedScore = RARITY_LEVELS.some((level) => level.score === score) ? score : 0;

  return (
    <div
      className={`launch-scene launch-${allowedScore}`}
      role="img"
      aria-label={`The spaceship launched to the ${tier} level for ${score} points`}
    >
      <div className="launch-stars" aria-hidden="true">✦ · ✦ ·</div>
      <div className="launch-score"><strong>{score}</strong><span>points</span></div>
      <div className="altitude-lines" aria-hidden="true">
        {RARITY_LEVELS.map((level) => (
          <span className={`altitude altitude-${level.score}`} key={level.score}>
            <b>{level.score}</b>
          </span>
        ))}
      </div>
      <div className="rocket" aria-hidden="true">
        <div className="rocket-flame"><i /><i /><i /></div>
        <div className="rocket-fin rocket-fin-left" />
        <div className="rocket-fin rocket-fin-right" />
        <div className="rocket-capsule">
          <div className="rocket-window">
            <Image src="/raccoon-astronaut.png" alt="" width={96} height={96} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Game() {
  const [game, setGame] = useState<GameDay | null>(null);
  const [phase, setPhase] = useState<Phase>("loading");
  const [error, setError] = useState("");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [seconds, setSeconds] = useState(QUESTION_SECONDS);
  const [results, setResults] = useState<PlayedAnswer[]>([]);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    fetch("/api/game", { cache: "no-store" })
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error ?? "The game could not load.");
        return payload as GameDay;
      })
      .then((payload) => {
        setGame(payload);
        setPhase("intro");
      })
      .catch((caught: Error) => {
        setError(caught.message);
        setPhase("error");
      });
  }, []);

  const currentQuestion = game?.questions[questionIndex];

  const submitAnswer = useCallback(
    async (submitted: string) => {
      if (!currentQuestion || checking || phase !== "question") return;
      setChecking(true);

      try {
        let result: AnswerResult;
        if (!submitted.trim()) {
          result = { accepted: false, canonicalAnswer: null, score: 0, tier: "Empty paws" };
        } else {
          const response = await fetch("/api/answer", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ questionId: currentQuestion.id, answer: submitted }),
          });
          const payload = await response.json();
          if (!response.ok) throw new Error(payload.error ?? "Your answer could not be checked.");
          result = payload as AnswerResult;
        }

        setResults((previous) => [
          ...previous,
          { ...result, submitted: submitted.trim() || "No answer", prompt: currentQuestion.prompt },
        ]);
        setPhase("reveal");
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : "Your answer could not be checked.");
        setPhase("error");
      } finally {
        setChecking(false);
      }
    },
    [checking, currentQuestion, phase],
  );

  useEffect(() => {
    if (phase !== "question") return;
    if (seconds <= 0) {
      void submitAnswer("");
      return;
    }
    const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [phase, seconds, submitAnswer]);

  const total = useMemo(() => results.reduce((sum, result) => sum + result.score, 0), [results]);

  function start() {
    setQuestionIndex(0);
    setAnswer("");
    setSeconds(QUESTION_SECONDS);
    setResults([]);
    setPhase("question");
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void submitAnswer(answer);
  }

  function nextQuestion() {
    if (!game) return;
    if (questionIndex >= game.questions.length - 1) {
      setPhase("results");
      return;
    }
    setQuestionIndex((value) => value + 1);
    setAnswer("");
    setSeconds(QUESTION_SECONDS);
    setPhase("question");
  }

  async function share() {
    const blocks = results.map((result) => (result.score >= 80 ? "🦝" : result.score >= 40 ? "🍓" : result.score > 0 ? "🌰" : "🫳")).join("");
    const text = `Reannillion ${total}/${(game?.questions.length ?? 7) * 100}\n${blocks}\nHow well do you know Reanna?`;
    if (navigator.share) {
      await navigator.share({ text });
    } else {
      await navigator.clipboard.writeText(text);
    }
  }

  if (phase === "loading") {
    return <section className="card status-card"><span className="paw-loader">●</span>Rummaging around…</section>;
  }

  if (phase === "error") {
    return (
      <section className="card status-card">
        <p className="eyebrow">Oh, crumbs</p>
        <h1>The bin is stuck</h1>
        <p>{error}</p>
      </section>
    );
  }

  if (!game) return null;

  if (phase === "intro") {
    return (
      <section className="card intro-card">
        <span className="edition-sticker">one night only</span>
        <RaccoonMascot />
        <p className="eyebrow">A very serious quiz about</p>
        <h1>{game.title}</h1>
        <p className="lede">{game.intro}</p>
        <div className="rules">
          <div><strong>7</strong><span>questions</span></div>
          <div><strong>25</strong><span>seconds each</span></div>
          <div><strong>100</strong><span>rarest score</span></div>
        </div>
        <RarityGuide />
        <button className="primary-button" onClick={start}>Start rummaging</button>
        <p className="fine-print">The more obscure the answer, the bigger the snack haul.</p>
      </section>
    );
  }

  if (phase === "question" && currentQuestion) {
    const progress = ((questionIndex + 1) / game.questions.length) * 100;
    return (
      <section className="card question-card">
        <header className="game-header">
          <span className="mini-logo"><span>🦝</span> REANNILLION</span>
          <span className={`timer ${seconds <= 7 ? "timer-low" : ""}`}>{seconds}s</span>
        </header>
        <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
        <p className="eyebrow">Question {questionIndex + 1} of {game.questions.length}</p>
        {currentQuestion.category && <p className="category">{currentQuestion.category}</p>}
        <h2>{currentQuestion.prompt}</h2>
        <form onSubmit={onSubmit}>
          <label htmlFor="answer">Your answer</label>
          <input
            id="answer"
            autoFocus
            autoComplete="off"
            maxLength={120}
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder="What would a clever raccoon say?"
          />
          <button className="primary-button" disabled={checking || !answer.trim()}>
            {checking ? "Checking the stash…" : "Lock it in"}
          </button>
        </form>
        <RarityGuide compact />
      </section>
    );
  }

  if (phase === "reveal") {
    const latest = results.at(-1)!;
    return (
      <section className="card reveal-card">
        <p className="eyebrow">The raccoon jury says…</p>
        <RocketLaunch score={latest.score} tier={latest.tier} />
        <h2>{latest.tier}</h2>
        <p className="submitted-answer">{latest.canonicalAnswer ?? latest.submitted}</p>
        <p>{latest.accepted ? "A fine addition to the snack stash." : "Nothing but crumbs this time."}</p>
        <button className="primary-button" onClick={nextQuestion}>
          {questionIndex === game.questions.length - 1 ? "Count the snacks" : "Scurry on"}
        </button>
      </section>
    );
  }

  return (
    <section className="card results-card">
      <RaccoonMascot small />
      <p className="eyebrow">The final snack count</p>
      <h1>{total}<span> / {game.questions.length * 100}</span></h1>
      <p className="result-title">{total >= 560 ? "One in a Reannillion" : total >= 350 ? "Head of the raccoon council" : "Raccoon apprentice"}</p>
      <div className="answer-list">
        {results.map((result, index) => (
          <div className="answer-row" key={`${result.prompt}-${index}`}>
            <span>{index + 1}</span>
            <div><strong>{result.canonicalAnswer ?? result.submitted}</strong><small>{result.tier}</small></div>
            <b>{result.score}</b>
          </div>
        ))}
      </div>
      <button className="primary-button" onClick={() => void share()}>Share your score</button>
      <button className="text-button" onClick={start}>Play again</button>
    </section>
  );
}
