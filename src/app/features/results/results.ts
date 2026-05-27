import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { QuizStateService } from '../quiz/quiz-state.service';

@Component({
  selector: 'app-results',
  imports: [RouterLink],
  templateUrl: './results.html',
  styleUrl: './results.scss',
})
export class ResultsComponent {
  private readonly router = inject(Router);
  protected readonly state = inject(QuizStateService);

  replay(): void {
    this.state.reset();
    this.router.navigate(['/home']);
  }
}
