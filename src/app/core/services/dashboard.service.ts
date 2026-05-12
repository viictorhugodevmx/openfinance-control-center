import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

import { DASHBOARD_OVERVIEW_MOCK } from '../mocks/dashboard.mock';
import { DashboardOverview } from '../models/dashboard.models';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  getOverview(): Observable<DashboardOverview> {
    return of(DASHBOARD_OVERVIEW_MOCK).pipe(delay(450));
  }
}
