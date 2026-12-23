import type { GameDay } from "@/lib/types";

export const demoGame: GameDay = {
  title: "Reannillion",
  intro:
    "Seven questions about Reanna. The rarer your answer, the better the raccoon snack haul.",
  questions: [
    ["1", 1, "What is an animal that Reanna has ever called her favourite animal?", "Creature feature"],
    ["2", 2, "Name a song in Reanna’s Spotify Wrapped 2026.", "Soundtrack"],
    ["3", 3, "Name a city Reanna has visited.", "Coordinates"],
    ["4", 4, "Name an app on Reanna's phone.", "Pocket apps"],
    ["5", 5, "Name a dinner food Reanna enjoys.", "Snack stash"],
    ["6", 6, "Name a hobby or phase Reanna has had.", "Reanna lore"],
    ["7", 7, "Name a toy Reanna had as a child.", "Toy box"],
  ].map(([id, position, prompt, category]) => ({
    id: `demo-${id}`,
    position: Number(position),
    prompt: String(prompt),
    category: String(category),
  })),
};
