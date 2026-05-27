import { Flag } from '../../core/models/flag.model';

export function shuffle<T>(xs: readonly T[]): T[] {
  const out = [...xs];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function pickDistractors(pool: readonly Flag[], answer: Flag, n = 3): Flag[] {
  const candidates = pool.filter((f) => f.id !== answer.id);
  return shuffle(candidates).slice(0, n);
}

export function buildChoices(pool: readonly Flag[], answer: Flag, n = 4): Flag[] {
  return shuffle([answer, ...pickDistractors(pool, answer, n - 1)]);
}

export function normalizeAnswer(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

export function isCorrect(given: string, expected: string): boolean {
  return normalizeAnswer(given) === normalizeAnswer(expected);
}
