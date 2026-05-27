import { inject } from '@angular/core';
import { CanMatchFn, Router, UrlTree } from '@angular/router';

import { QuizStateService } from './quiz-state.service';

export const resultsFinishedGuard: CanMatchFn = (): boolean | UrlTree => {
  const state = inject(QuizStateService);
  const router = inject(Router);
  return state.isFinished() ? true : router.createUrlTree(['/home']);
};
