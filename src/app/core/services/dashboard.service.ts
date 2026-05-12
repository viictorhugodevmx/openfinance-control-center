import { Injectable, inject } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

import { environment } from '../../../environments/environment';
import { DASHBOARD_OVERVIEW_MOCK } from '../mocks/dashboard.mock';
import { DashboardOverview } from '../models/dashboard.models';
import { OpenFinanceApiService } from './open-finance-api.service';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private readonly openFinanceApi = inject(OpenFinanceApiService);

  getOverview(): Observable<DashboardOverview> {
    if (environment.apiMode === 'sandbox') {
      return this.openFinanceApi.get<DashboardOverview>('/dashboard/overview');
    }

    return of(DASHBOARD_OVERVIEW_MOCK).pipe(delay(450));
  }
}
