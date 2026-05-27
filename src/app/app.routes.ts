import { Routes } from '@angular/router';

import { resultsFinishedGuard } from './features/quiz/results-finished.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home').then((m) => m.HomeComponent),
  },
  {
    path: 'quiz',
    loadComponent: () => import('./features/quiz/quiz').then((m) => m.QuizComponent),
  },
  {
    path: 'results',
    canMatch: [resultsFinishedGuard],
    loadComponent: () =>
      import('./features/results/results').then((m) => m.ResultsComponent),
  },
  {
    path: 'gallery',
    loadComponent: () =>
      import('./features/gallery/gallery').then((m) => m.GalleryComponent),
  },
  {
    path: 'leaderboard',
    loadComponent: () =>
      import('./features/leaderboard/leaderboard').then((m) => m.LeaderboardComponent),
  },
  { path: '**', redirectTo: 'home' },
];
