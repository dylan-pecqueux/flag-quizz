export interface Score {
  id: number;
  score: number;
  userName: string;
  numberOfQuestions: number;
}

export interface CreateScorePayload {
  score: number;
  userName: string;
  numberOfQuestions: number;
}
