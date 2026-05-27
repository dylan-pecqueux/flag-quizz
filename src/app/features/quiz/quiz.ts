import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';

import { FlagsApiService } from '../../core/services/flags-api.service';
import { Flag } from '../../core/models/flag.model';
import { QuizMode, QuizStateService } from './quiz-state.service';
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
  protected readonly state = inject(QuizStateService);

  readonly mode = input<QuizMode>('qcm');
  readonly count = input<number | string>(10);

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly choices = signal<Flag[]>([]);
  readonly answered = signal(false);

  readonly progress = computed(() => ({
    current: Math.min(this.state.currentIndex() + 1, this.state.total()),
    total: this.state.total(),
  }));

  ngOnInit(): void {
    this.api.list().subscribe({
      next: (flags) => {
        if (flags.length < 4) {
          this.error.set('Il faut au moins 4 drapeaux en base pour lancer un quiz.');
          this.loading.set(false);
          return;
        }
        const n = Math.max(1, Math.floor(Number(this.count()) || 10));
        this.state.start(flags, n, this.mode());
        this.refreshChoices();
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Impossible de charger les drapeaux. L\'API est-elle démarrée ?');
        this.loading.set(false);
      },
    });
  }

  onAnswered(payload: { given: string; correct: boolean }): void {
    this.answered.set(true);
    this.state.submit(payload.given, payload.correct);
  }

  next(): void {
    this.state.advance();
    if (this.state.isFinished()) {
      this.router.navigate(['/results']);
      return;
    }
    this.answered.set(false);
    this.refreshChoices();
  }

  private refreshChoices(): void {
    const current = this.state.currentFlag();
    if (!current) {
      this.choices.set([]);
      return;
    }
    this.choices.set(buildChoices(this.state.pool(), current));
  }
}
