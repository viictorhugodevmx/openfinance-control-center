import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OpenFinanceApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.openFinanceApiBaseUrl;

  get<T>(path: string): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}${path}`);
  }

  post<TResponse, TPayload>(path: string, payload: TPayload): Observable<TResponse> {
    return this.http.post<TResponse>(`${this.baseUrl}${path}`, payload);
  }
}
