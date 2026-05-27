import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Flag } from '../models/flag.model';

@Injectable({ providedIn: 'root' })
export class FlagsApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/flags`;

  list(): Observable<Flag[]> {
    return this.http.get<Flag[]>(this.baseUrl);
  }

  get(id: number): Observable<Flag> {
    return this.http.get<Flag>(`${this.baseUrl}/${id}`);
  }
}
