import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

import { CONSENTS_MOCK } from '../mocks/consents.mock';
import { Consent } from '../models/consent.models';

@Injectable({
  providedIn: 'root'
})
export class ConsentsService {
  getConsents(): Observable<Consent[]> {
    return of(CONSENTS_MOCK).pipe(delay(350));
  }

  getConsentsByCustomerId(customerId: string): Observable<Consent[]> {
    const consents = CONSENTS_MOCK.filter((consent) => consent.customerId === customerId);

    return of(consents).pipe(delay(250));
  }
}
