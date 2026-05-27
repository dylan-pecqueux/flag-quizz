# Flag Quizz — Front

Petite app Angular 21 (composants standalone, signals) qui sert un quiz sur les drapeaux. Les drapeaux sont chargés depuis l'API NestJS du dossier voisin `flag-quizz-api/` ; les images proviennent de [flagcdn.com](https://flagcdn.com).

## Prérequis

- Node 20+
- API `flag-quizz-api/` démarrée (par défaut sur `http://localhost:3000`) avec une base PostgreSQL peuplée (`npm run seed:flags` côté API)
- CORS activé côté API pour `http://localhost:4200`

## Démarrer

```bash
npm install
npm start        # ng serve, http://localhost:4200
```

Autres scripts :

```bash
npm run build    # build prod
npm test         # vitest
```

## Configuration

L'URL de l'API se règle via `src/environments/` :

- `environment.development.ts` → `apiBaseUrl: 'http://localhost:3000'` (utilisé par `ng serve`)
- `environment.ts` → valeur de prod (à compléter au déploiement)

La substitution est branchée dans `angular.json` via `fileReplacements` sur la config `development`.

## Architecture

```
src/app/
├── core/           # modèles + service d'accès API (FlagsApiService)
├── features/
│   ├── home/       # choix mode + nombre de questions
│   ├── quiz/       # page de jeu + composants (FlagCard, McqChoices, TextAnswer)
│   ├── results/    # score + récap
│   └── gallery/    # grid de tous les drapeaux
└── shared/         # composants UI partagés (vide pour l'instant)
```

État du quiz : `QuizStateService` (signals) — `deck`, `currentIndex`, `answers`, `score`, `currentFlag`. Pas de persistance, pas de NgRx.

## Modes de jeu

- **QCM** : 4 choix générés via `pickDistractors()` (drapeaux pris aléatoirement dans le pool, hors bonne réponse).
- **Saisie libre** : comparaison tolérante via `normalizeAnswer()` (lowercase + suppression des diacritiques).
