import { Flag } from '../../core/models/flag.model';
import { MCQ_OPTIONS_COUNT } from './quiz.config';

export function shuffle<T>(xs: readonly T[]): T[] {
  const out = [...xs];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function pickN<T>(xs: readonly T[], n: number): T[] {
  return shuffle(xs).slice(0, Math.max(0, n));
}

export function buildChoices(
  pool: readonly Flag[],
  answer: Flag,
  size = MCQ_OPTIONS_COUNT,
): Flag[] {
  const distractors = pickN(
    pool.filter((f) => f.id !== answer.id),
    size - 1,
  );
  const insertAt = Math.floor(Math.random() * (distractors.length + 1));
  distractors.splice(insertAt, 0, answer);
  return distractors;
}

export function normalizeAnswer(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

export function isAnswerCorrect(given: string, expected: string): boolean {
  return normalizeAnswer(given) === normalizeAnswer(expected);
}
