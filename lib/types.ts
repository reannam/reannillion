export type Question = {
  id: string;
  position: number;
  prompt: string;
  category: string | null;
};

export type GameDay = {
  title: string;
  intro: string;
  questions: Question[];
};

export type AnswerResult = {
  accepted: boolean;
  canonicalAnswer: string | null;
  score: number;
  tier: string;
};
