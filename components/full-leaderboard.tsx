"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { COMPLETION_STORAGE_KEY } from "@/lib/completion";
import type { LeaderboardEntry } from "@/lib/types";

export function FullLeaderboard() {
  const [unlocked, setUnlocked] = useState<boolean | null>(null);
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const hasCompleted = window.localStorage.getItem(COMPLETION_STORAGE_KEY) === "true";
    setUnlocked(hasCompleted);
    if (!hasCompleted) return;

    const controller = new AbortController();
    fetch("/api/leaderboard?full=1", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error ?? "The leaderboard could not be loaded.");
        return payload.entries as LeaderboardEntry[];
      })
      .then(setEntries)
      .catch((caught: unknown) => {
        if (caught instanceof DOMException && caught.name === "AbortError") return;
        setError(caught instanceof Error ? caught.message : "The leaderboard could not be loaded.");
      });

    return () => controller.abort();
  }, []);

  if (unlocked === null) {
    return <section className="card status-card"><span className="paw-loader">●</span>Checking the guest list…</section>;
  }

  if (!unlocked) {
    return (
      <section className="card leaderboard-page-card leaderboard-locked-card">
        <p className="eyebrow">The hatch is locked</p>
        <h1>Play first, peek later</h1>
        <p className="lede">Finish a run of Reannillion to unlock the full night crew leaderboard in this browser.</p>
        <Link className="primary-button button-link" href="/">Play Reannillion</Link>
      </section>
    );
  }

  return (
    <section className="card leaderboard-page-card">
      <p className="eyebrow">Unlocked after playing</p>
      <div className="leaderboard-page-heading">
        <div>
          <h1>Night crew leaderboard</h1>
          <p>{entries.length} {entries.length === 1 ? "raccoon" : "raccoons"} in the score stash</p>
        </div>
        <span aria-hidden="true">🦝</span>
      </div>
      {error ? (
        <p className="leaderboard-error" role="alert">{error}</p>
      ) : entries.length > 0 ? (
        <ol className="leaderboard-list full-leaderboard-list">
          {entries.map((entry, index) => (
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
      <Link className="secondary-button button-link" href="/">Back to Reannillion</Link>
    </section>
  );
}
