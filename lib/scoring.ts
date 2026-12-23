export function normalizeAnswer(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("en-GB")
    .replace(/['’]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/^(a|an|the)\s+/, "");
}

export function tierForScore(score: number) {
  if (score >= 100) return "One in a Reannillion";
  if (score >= 85) return "Very rare";
  if (score >= 60) return "Rare";
  if (score >= 30) return "Uncommon";
  if (score === 15) return "Too clever";
  if (score >= 10) return "Obvious";
  return "Empty paws";
}
