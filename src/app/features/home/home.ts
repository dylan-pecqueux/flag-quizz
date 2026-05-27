import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import {
  DEFAULT_QUESTION_COUNT,
  MAX_QUESTION_COUNT,
  MCQ_OPTIONS_COUNT,
  MIN_QUESTION_COUNT,
  QuizMode,
  parseQuestionCount,
} from '../quiz/quiz.config';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent {
  private readonly router = inject(Router);

  readonly mode = signal<QuizMode>('qcm');
  readonly count = signal(DEFAULT_QUESTION_COUNT);

  readonly minCount = MIN_QUESTION_COUNT;
  readonly maxCount = MAX_QUESTION_COUNT;
  readonly mcqOptionsCount = MCQ_OPTIONS_COUNT;

  selectMode(mode: QuizMode): void {
    this.mode.set(mode);
  }

  updateCount(value: string): void {
    this.count.set(parseQuestionCount(value));
  }

  start(): void {
    this.router.navigate(['/quiz'], {
      queryParams: { mode: this.mode(), count: this.count() },
    });
  }
}
