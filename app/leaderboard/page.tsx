import { FullLeaderboard } from "@/components/full-leaderboard";

export default function LeaderboardPage() {
  return (
    <main className="leaderboard-page">
      <div className="planet planet-peach" aria-hidden="true" />
      <div className="planet planet-mint" aria-hidden="true" />
      <div className="sparkle sparkle-one" aria-hidden="true">✦</div>
      <div className="sparkle sparkle-two" aria-hidden="true">✷</div>
      <div className="sparkle sparkle-three" aria-hidden="true">✦</div>
      <FullLeaderboard />
    </main>
  );
}
