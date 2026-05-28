import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { Score } from '../../core/models/score.model';
import { ScoresApiService } from '../../core/services/scores-api.service';
import { QuizStateService } from '../quiz/quiz-state.service';

@Component({
  selector: 'app-leaderboard',
  imports: [FormsModule, RouterLink],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.scss',
})
export class LeaderboardComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly scoresApi = inject(ScoresApiService);
  protected readonly state = inject(QuizStateService);

  protected readonly scores = signal<Score[] | null>(null);
  protected readonly loading = signal(true);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly numberOfQuestions = signal<number | null>(null);
  protected readonly meId = signal<number | null>(null);

  protected readonly userName = signal('');
  protected readonly submitting = signal(false);

  protected readonly canSave = computed(
    () => this.state.isFinished() && this.meId() === null,
  );

  protected readonly playerPosition = computed(() => {
    const list = this.scores();
    const id = this.meId();
    if (!list || id === null) return null;
    const index = list.findIndex((s) => s.id === id);
    return index === -1 ? null : index + 1;
  });

  constructor() {
    const params = this.route.snapshot.queryParamMap;

    let numberOfQuestions: number | null = null;
    if (this.state.isFinished()) {
      numberOfQuestions = this.state.total();
    } else {
      const nRaw = params.get('n');
      if (nRaw) {
        const n = Number(nRaw);
        if (Number.isInteger(n) && n > 0) numberOfQuestions = n;
      }
    }

    if (numberOfQuestions === null) {
      this.router.navigate(['/home']);
      return;
    }

    this.numberOfQuestions.set(numberOfQuestions);

    const meRaw = params.get('me');
    if (meRaw) {
      const me = Number(meRaw);
      if (Number.isInteger(me)) this.meId.set(me);
    }

    this.loadList(numberOfQuestions, this.state.mode());
  }

  save(): void {
    const name = this.userName().trim();
    const n = this.numberOfQuestions();
    const mode = this.state.mode();
    if (!name || this.submitting() || n === null || !this.canSave()) return;

    this.submitting.set(true);
    this.errorMessage.set(null);

    this.scoresApi
      .create({ score: this.state.score(), userName: name, numberOfQuestions: n, typeOfQuiz: mode })
      .subscribe({
        next: (created) => {
          this.meId.set(created.id);
          this.router.navigate([], {
            relativeTo: this.route,
            queryParams: { n, mode, me: created.id },
            queryParamsHandling: 'merge',
            replaceUrl: true,
          });
          this.loadList(n, mode);
          this.submitting.set(false);
        },
        error: () => {
          this.errorMessage.set("Impossible d'enregistrer le score. Réessaie.");
          this.submitting.set(false);
        },
      });
  }

  private loadList(n: number, mode: string): void {
    this.loading.set(true);
    this.scoresApi.list(n, mode).subscribe({
      next: (list) => {
        this.scores.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('Impossible de charger le classement.');
        this.loading.set(false);
      },
    });
  }
}
