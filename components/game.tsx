"use client";

import Image from "next/image";
import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import type { AnswerKeyQuestion, AnswerResult, GameDay, LeaderboardEntry } from "@/lib/types";

type Phase = "loading" | "intro" | "question" | "reveal" | "results" | "error";

type PlayedAnswer = AnswerResult & {
  submitted: string;
  prompt: string;
};

const QUESTION_SECONDS = 25;
const RARITY_LEVELS = [
  { score: 10, label: "Obvious" },
  { score: 15, label: "Too clever" },
  { score: 30, label: "Uncommon" },
  { score: 60, label: "Rare" },
  { score: 85, label: "Very rare" },
  { score: 100, label: "One in a Reannillion" },
] as const;

function RarityGuide({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`rarity-wrap ${compact ? "rarity-compact" : ""}`}>
      <p className="rarity-heading">Rarity scores</p>
      <div className="rarity-guide" aria-label="Rarity scores from obvious and too clever to one in a Reannillion">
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

type RaccoonPose = "basic" | "waving" | "celebrating";

const RACCOON_IMAGES: Record<RaccoonPose, string> = {
  basic: "/basic-raccoon.png",
  waving: "/waving-raccoon.png",
  celebrating: "/celebrating-raccoon.png",
};

function RaccoonMascot({
  pose = "basic",
  small = false,
}: {
  pose?: RaccoonPose;
  small?: boolean;
}) {
  return (
    <div className={`mascot-scene mascot-${pose} ${small ? "mascot-small" : ""}`} aria-hidden="true">
      <span className="orbit-snack snack-berry">🍓</span>
      <span className="orbit-snack snack-cookie">🍪</span>
      <span className="orbit-snack snack-star">★</span>
      <Image
        className="raccoon-art"
        src={RACCOON_IMAGES[pose]}
        alt=""
        width={2000}
        height={2000}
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
        <Image className="rocket-art" src="/spaceship.png" alt="" width={2000} height={2000} />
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
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);
  const [leaderboardError, setLeaderboardError] = useState("");
  const [nickname, setNickname] = useState("");
  const [savingScore, setSavingScore] = useState(false);
  const [scoreSaved, setScoreSaved] = useState(false);
  const [answerKey, setAnswerKey] = useState<AnswerKeyQuestion[]>([]);
  const [answerKeyLoading, setAnswerKeyLoading] = useState(false);
  const [answerKeyError, setAnswerKeyError] = useState("");

  const loadLeaderboard = useCallback(async () => {
    setLeaderboardLoading(true);
    setLeaderboardError("");
    try {
      const response = await fetch("/api/leaderboard", { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "The leaderboard could not be loaded.");
      setLeaderboard(payload.entries as LeaderboardEntry[]);
    } catch (caught) {
      setLeaderboardError(caught instanceof Error ? caught.message : "The leaderboard could not be loaded.");
    } finally {
      setLeaderboardLoading(false);
    }
  }, []);

  const loadAnswerKey = useCallback(async () => {
    setAnswerKeyLoading(true);
    setAnswerKeyError("");
    try {
      const response = await fetch("/api/correct-answers", { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "The answer stash could not be loaded.");
      setAnswerKey(payload.questions as AnswerKeyQuestion[]);
    } catch (caught) {
      setAnswerKeyError(caught instanceof Error ? caught.message : "The answer stash could not be loaded.");
    } finally {
      setAnswerKeyLoading(false);
    }
  }, []);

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

  useEffect(() => {
    if (phase !== "results") return;
    void loadLeaderboard();
    void loadAnswerKey();
  }, [loadAnswerKey, loadLeaderboard, phase]);

  const currentQuestion = game?.questions[questionIndex];

  const submitAnswer = useCallback(
    async (submitted: string) => {
      if (!currentQuestion || checking || phase !== "question") return;
      setChecking(true);

      try {
        let result: AnswerResult;
        if (!submitted.trim()) {
          result = { accepted: false, canonicalAnswer: null, score: 0, tier: "Empty paws", funFact: null };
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
    setLeaderboard([]);
    setLeaderboardError("");
    setNickname("");
    setScoreSaved(false);
    setAnswerKey([]);
    setAnswerKeyError("");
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
    try {
      if (navigator.share) {
        await navigator.share({ text });
      } else {
        await navigator.clipboard.writeText(text);
      }
    } catch (caught) {
      if (!(caught instanceof DOMException && caught.name === "AbortError")) throw caught;
    }
  }

  async function submitLeaderboard(event: FormEvent) {
    event.preventDefault();
    if (!nickname.trim() || savingScore || scoreSaved) return;
    setSavingScore(true);
    setLeaderboardError("");

    try {
      const response = await fetch("/api/leaderboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nickname, score: total }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Your score could not be saved.");
      setScoreSaved(true);
      await loadLeaderboard();
    } catch (caught) {
      setLeaderboardError(caught instanceof Error ? caught.message : "Your score could not be saved.");
    } finally {
      setSavingScore(false);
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
        <RaccoonMascot pose="waving" />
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
          <span className="mini-logo">
            <Image src="/basic-raccoon.png" alt="" width={2000} height={2000} />
            REANNILLION
          </span>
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
        {latest.funFact && (
          <aside className="fun-fact">
            <strong>Raccoon fact file</strong>
            <span>{latest.funFact}</span>
          </aside>
        )}
        <p>{latest.accepted ? "A fine addition to the snack stash." : "Nothing but crumbs this time."}</p>
        <button className="primary-button" onClick={nextQuestion}>
          {questionIndex === game.questions.length - 1 ? "Count the snacks" : "Scurry on"}
        </button>
      </section>
    );
  }

  return (
    <section className="card results-card">
      <RaccoonMascot pose="celebrating" small />
      <p className="eyebrow">The final snack count</p>
      <h1>{total}<span> / {game.questions.length * 100}</span></h1>
      <p className="result-title">{total >= 560 ? "One in a Reannillion" : total >= 350 ? "Head of the raccoon council" : "Raccoon apprentice"}</p>
      <section className="answer-key-card" aria-labelledby="answer-key-title">
        <p className="eyebrow">The full debrief</p>
        <h2 id="answer-key-title">Your answers + the whole stash</h2>
        <p className="section-intro">Open a question to see every accepted answer and its score.</p>
        {answerKeyError && <p className="answer-key-error" role="alert">{answerKeyError}</p>}
        {answerKeyLoading ? (
          <p className="answer-key-status">Rummaging through the answer stash…</p>
        ) : answerKey.length > 0 ? (
          <div className="answer-review-list">
            {answerKey.map((question) => {
              const played = results[question.position - 1];
              return (
                <details className="answer-review" key={question.id}>
                  <summary>
                    <span className="answer-number">{question.position}</span>
                    <span className="answer-summary-copy">
                      <small>You answered</small>
                      <strong>{played?.canonicalAnswer ?? played?.submitted ?? "No answer"}</strong>
                      <em>{question.answers.length} accepted answers</em>
                    </span>
                    <span className={`review-score rarity-${played?.score ?? 0}`}>{played?.score ?? 0}</span>
                  </summary>
                  <div className="answer-review-body">
                    <h3>{question.prompt}</h3>
                    {question.answers.length > 0 ? (
                      <ul className="correct-answer-list">
                        {question.answers.map((accepted) => (
                          <li key={`${question.id}-${accepted.canonicalAnswer}`}>
                            <div>
                              <strong>{accepted.canonicalAnswer}</strong>
                              {accepted.funFact && <small>{accepted.funFact}</small>}
                            </div>
                            <span className={`answer-score rarity-${accepted.score}`} title={accepted.tier}>
                              {accepted.score}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="answer-key-status">No accepted answers have been added yet.</p>
                    )}
                  </div>
                </details>
              );
            })}
          </div>
        ) : (
          <p className="answer-key-status">No answer key is available yet.</p>
        )}
      </section>
      <section className="leaderboard-card" aria-labelledby="leaderboard-title">
        <p className="eyebrow">Unlocked after playing</p>
        <h2 id="leaderboard-title">Night crew leaderboard</h2>
        {!scoreSaved ? (
          <form className="leaderboard-form" onSubmit={submitLeaderboard}>
            <label htmlFor="nickname">Leave a nickname with your score</label>
            <div>
              <input
                id="nickname"
                autoComplete="nickname"
                maxLength={24}
                value={nickname}
                onChange={(event) => setNickname(event.target.value)}
                placeholder="Snack Bandit"
              />
              <button className="primary-button" disabled={savingScore || !nickname.trim()}>
                {savingScore ? "Saving…" : `Post ${total}`}
              </button>
            </div>
          </form>
        ) : (
          <p className="leaderboard-thanks">Your score is in the stash.</p>
        )}
        {leaderboardError && <p className="leaderboard-error" role="alert">{leaderboardError}</p>}
        {leaderboardLoading ? (
          <p className="leaderboard-empty">Checking the night crew…</p>
        ) : leaderboard.length > 0 ? (
          <ol className="leaderboard-list">
            {leaderboard.map((entry, index) => (
              <li key={entry.id}>
                <span>{index + 1}</span>
                <strong>{entry.nickname}</strong>
                <b>{entry.score}</b>
              </li>
            ))}
          </ol>
        ) : (
          <p className="leaderboard-empty">No scores yet. You could be the first.</p>
        )}
      </section>
      <button className="primary-button" onClick={() => void share()}>Share your score</button>
      <button className="text-button" onClick={start}>Play again</button>
    </section>
  );
}
