export interface Score {
  id: number;
  score: number;
  userName: string;
  numberOfQuestions: number;
  typeOfQuiz: string;
}

export interface CreateScorePayload {
  score: number;
  userName: string;
  numberOfQuestions: number;
  typeOfQuiz: string;
}
