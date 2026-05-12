import { Injectable } from '@angular/core';

import { environment } from '../../../environments/environment';
import { ApiMode } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {
  readonly appName = environment.appName;
  readonly apiMode: ApiMode = environment.apiMode;
  readonly openFinanceApiBaseUrl = environment.openFinanceApiBaseUrl;

  isMockMode(): boolean {
    return this.apiMode === 'mock';
  }

  isSandboxMode(): boolean {
    return this.apiMode === 'sandbox';
  }
}
