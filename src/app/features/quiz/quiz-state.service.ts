import { Injectable, computed, signal } from '@angular/core';

import { Flag } from '../../core/models/flag.model';
import { shuffle } from './quiz.utils';

export type QuizMode = 'qcm' | 'input';

export interface QuizAnswer {
  flagId: number;
  expected: string;
  given: string;
  correct: boolean;
}

@Injectable({ providedIn: 'root' })
export class QuizStateService {
  private readonly _pool = signal<Flag[]>([]);
  private readonly _deck = signal<Flag[]>([]);
  private readonly _currentIndex = signal(0);
  private readonly _answers = signal<QuizAnswer[]>([]);
  private readonly _mode = signal<QuizMode>('qcm');

  readonly mode = this._mode.asReadonly();
  readonly pool = this._pool.asReadonly();
  readonly deck = this._deck.asReadonly();
  readonly currentIndex = this._currentIndex.asReadonly();
  readonly answers = this._answers.asReadonly();

  readonly currentFlag = computed<Flag | null>(
    () => this._deck()[this._currentIndex()] ?? null,
  );
  readonly score = computed(() => this._answers().filter((a) => a.correct).length);
  readonly isFinished = computed(
    () => this._deck().length > 0 && this._answers().length >= this._deck().length,
  );
  readonly total = computed(() => this._deck().length);

  start(pool: Flag[], count: number, mode: QuizMode): void {
    const deck = shuffle(pool).slice(0, Math.min(count, pool.length));
    this._pool.set(pool);
    this._deck.set(deck);
    this._currentIndex.set(0);
    this._answers.set([]);
    this._mode.set(mode);
  }

  submit(given: string, correct: boolean): void {
    const flag = this.currentFlag();
    if (!flag) return;
    this._answers.update((xs) => [
      ...xs,
      { flagId: flag.id, expected: flag.country, given, correct },
    ]);
  }

  advance(): void {
    this._currentIndex.update((i) => i + 1);
  }

  reset(): void {
    this._pool.set([]);
    this._deck.set([]);
    this._currentIndex.set(0);
    this._answers.set([]);
  }
}
