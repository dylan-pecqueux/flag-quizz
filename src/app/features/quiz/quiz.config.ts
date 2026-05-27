export const MCQ_OPTIONS_COUNT = 4;

export const DEFAULT_QUESTION_COUNT = 10;
export const MIN_QUESTION_COUNT = 1;
export const MAX_QUESTION_COUNT = 100;

export const QUIZ_MODES = ['qcm', 'input'] as const;
export type QuizMode = (typeof QUIZ_MODES)[number];

export function parseQuizMode(value: unknown): QuizMode {
  return (QUIZ_MODES as readonly string[]).includes(value as string)
    ? (value as QuizMode)
    : 'qcm';
}

export function parseQuestionCount(value: unknown): number {
  const n = Math.floor(Number(value));
  if (!Number.isFinite(n) || n < MIN_QUESTION_COUNT) return DEFAULT_QUESTION_COUNT;
  return Math.min(n, MAX_QUESTION_COUNT);
}
