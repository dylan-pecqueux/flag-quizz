import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { CreateScorePayload, Score } from '../models/score.model';

@Injectable({ providedIn: 'root' })
export class ScoresApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/scores`;

  list(numberOfQuestions: number, typeOfQuiz: string): Observable<Score[]> {
    const params = new HttpParams().set('numberOfQuestions', numberOfQuestions).set('typeOfQuiz', typeOfQuiz);
    return this.http.get<Score[]>(this.baseUrl, { params });
  }

  create(payload: CreateScorePayload): Observable<Score> {
    return this.http.post<Score>(this.baseUrl, payload);
  }
}
