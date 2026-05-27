import { Injectable, computed, signal } from '@angular/core';

import { Flag } from '../../core/models/flag.model';
import { QuizMode } from './quiz.config';
import { isAnswerCorrect, pickN } from './quiz.utils';

export type { QuizMode } from './quiz.config';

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
  readonly total = computed(() => this._deck().length);
  readonly isFinished = computed(
    () => this.total() > 0 && this._answers().length >= this.total(),
  );
  readonly isStarted = computed(() => this.total() > 0);
  readonly currentAnswered = computed(
    () => this._answers().length > this._currentIndex(),
  );

  start(pool: Flag[], count: number, mode: QuizMode): void {
    this._pool.set(pool);
    this._deck.set(pickN(pool, Math.min(count, pool.length)));
    this._currentIndex.set(0);
    this._answers.set([]);
    this._mode.set(mode);
  }

  submit(given: string): void {
    const flag = this.currentFlag();
    if (!flag) return;
    if (this.currentAnswered()) return;
    const correct =
      this._mode() === 'qcm'
        ? given === flag.country
        : isAnswerCorrect(given, flag.country);
    this._answers.update((xs) => [
      ...xs,
      { flagId: flag.id, expected: flag.country, given, correct },
    ]);
  }

  advance(): void {
    if (this._currentIndex() >= this.total()) return;
    this._currentIndex.update((i) => i + 1);
  }

  reset(): void {
    this._pool.set([]);
    this._deck.set([]);
    this._currentIndex.set(0);
    this._answers.set([]);
  }
}
