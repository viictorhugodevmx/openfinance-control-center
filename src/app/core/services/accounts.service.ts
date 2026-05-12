import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

import { ACCOUNTS_MOCK } from '../mocks/accounts.mock';
import { Account } from '../models/account.models';

@Injectable({
  providedIn: 'root'
})
export class AccountsService {
  getAccounts(): Observable<Account[]> {
    return of(ACCOUNTS_MOCK).pipe(delay(350));
  }

  getAccountsByCustomerId(customerId: string): Observable<Account[]> {
    const accounts = ACCOUNTS_MOCK.filter((account) => account.customerId === customerId);

    return of(accounts).pipe(delay(250));
  }
}
