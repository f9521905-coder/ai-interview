// 前後端共用的型別與設定
export const DEFAULT_QUESTIONS = 3;
export const MIN_QUESTIONS = 1;
export const MAX_QUESTIONS = 10;

export type Turn = { role: "interviewer" | "candidate"; content: string };

export type QuestionReview = {
  question: string;
  answer: string;
  comment: string; // 對這題回答的點評
  betterAnswer: string; // 比較好的回答方式（示範）
};

export type Feedback = {
  score: number; // 0-100
  summary: string;
  strengths: string[];
  improvements: string[];
  reviews: QuestionReview[];
};

export type InterviewResponse =
  | { type: "question"; question: string; questionNumber: number }
  | { type: "feedback"; feedback: Feedback };
