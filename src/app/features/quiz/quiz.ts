import { Component, DestroyRef, OnInit, computed, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';

import { FlagsApiService } from '../../core/services/flags-api.service';
import { QuizStateService } from './quiz-state.service';
import {
  MCQ_OPTIONS_COUNT,
  QuizMode,
  parseQuestionCount,
  parseQuizMode,
} from './quiz.config';
import { FlagCardComponent } from './components/flag-card/flag-card';
import { McqChoicesComponent } from './components/mcq-choices/mcq-choices';
import { TextAnswerComponent } from './components/text-answer/text-answer';
import { buildChoices } from './quiz.utils';

@Component({
  selector: 'app-quiz',
  imports: [FlagCardComponent, McqChoicesComponent, TextAnswerComponent],
  templateUrl: './quiz.html',
  styleUrl: './quiz.scss',
})
export class QuizComponent implements OnInit {
  private readonly api = inject(FlagsApiService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly state = inject(QuizStateService);

  readonly mode = input<QuizMode, unknown>('qcm', { transform: parseQuizMode });
  readonly count = input<number, unknown>(10, { transform: parseQuestionCount });

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly answered = this.state.currentAnswered;
  readonly choices = computed(() => {
    const current = this.state.currentFlag();
    if (!current || this.state.mode() !== 'qcm') return [];
    return buildChoices(this.state.pool(), current);
  });
  readonly progress = computed(() => ({
    current: this.state.currentIndex() + 1,
    total: this.state.total(),
  }));

  ngOnInit(): void {
    if (this.state.isStarted() && !this.state.isFinished()) return;

    this.loading.set(true);
    this.api
      .list()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (flags) => {
          if (flags.length < MCQ_OPTIONS_COUNT) {
            this.error.set(
              `Il faut au moins ${MCQ_OPTIONS_COUNT} drapeaux en base pour lancer un quiz.`,
            );
            this.loading.set(false);
            return;
          }
          this.state.start(flags, this.count(), this.mode());
          this.loading.set(false);
        },
        error: (err) => {
          console.error(err);
          this.error.set("Impossible de charger les drapeaux. L'API est-elle démarrée ?");
          this.loading.set(false);
        },
      });
  }

  onAnswered(given: string): void {
    this.state.submit(given);
  }

  next(): void {
    if (!this.state.isFinished()) this.state.advance();
    if (this.state.isFinished()) this.router.navigate(['/results']);
  }
}
