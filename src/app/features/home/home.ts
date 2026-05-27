import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

import { QuizMode } from '../quiz/quiz-state.service';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent {
  private readonly router = inject(Router);

  readonly mode = signal<QuizMode>('qcm');
  readonly count = signal(10);

  selectMode(mode: QuizMode): void {
    this.mode.set(mode);
  }

  updateCount(value: string): void {
    const n = Number(value);
    if (Number.isFinite(n) && n > 0) this.count.set(Math.floor(n));
  }

  start(): void {
    this.router.navigate(['/quiz'], {
      queryParams: { mode: this.mode(), count: this.count() },
    });
  }
}
