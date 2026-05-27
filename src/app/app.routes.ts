import { Routes } from '@angular/router';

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
    loadComponent: () =>
      import('./features/results/results').then((m) => m.ResultsComponent),
  },
  {
    path: 'gallery',
    loadComponent: () =>
      import('./features/gallery/gallery').then((m) => m.GalleryComponent),
  },
  { path: '**', redirectTo: 'home' },
];
