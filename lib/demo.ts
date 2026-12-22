import type { GameDay } from "@/lib/types";

export const demoGame: GameDay = {
  title: "Reannillion",
  intro:
    "Seven questions about Reanna. The rarer your answer, the better the raccoon snack haul.",
  questions: [
    ["1", 1, "What is an animal that Reanna has ever called her favourite animal?", "Creature feature"],
    ["2", 2, "Name a song in Reanna’s Spotify Wrapped 2026.", "Soundtrack"],
    ["3", 3, "Name a city Reanna has visited.", "Coordinates"],
    ["4", 4, "Name a TV series Reanna has watched more than once.", "Screen time"],
    ["5", 5, "Name a food Reanna would happily eat for dinner.", "Fuel"],
    ["6", 6, "Name something Reanna almost always carries in her bag.", "Inventory"],
    ["7", 7, "Name a phrase or word Reanna says a lot.", "Reanna-isms"],
  ].map(([id, position, prompt, category]) => ({
    id: `demo-${id}`,
    position: Number(position),
    prompt: String(prompt),
    category: String(category),
  })),
};
