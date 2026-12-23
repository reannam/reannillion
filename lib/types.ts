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
  funFact: string | null;
};

export type LeaderboardEntry = {
  id: string;
  nickname: string;
  score: number;
  createdAt: string;
};

export type AnswerKeyAnswer = {
  canonicalAnswer: string;
  aliases: string[];
  score: number;
  tier: string;
  funFact: string | null;
};

export type AnswerKeyQuestion = {
  id: string;
  position: number;
  prompt: string;
  answers: AnswerKeyAnswer[];
};
