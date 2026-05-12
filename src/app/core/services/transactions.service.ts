import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

import { TRANSACTIONS_MOCK } from '../mocks/transactions.mock';
import { Transaction } from '../models/transaction.models';

@Injectable({
  providedIn: 'root'
})
export class TransactionsService {
  getTransactions(): Observable<Transaction[]> {
    return of(TRANSACTIONS_MOCK).pipe(delay(350));
  }

  getTransactionsByCustomerId(customerId: string): Observable<Transaction[]> {
    const transactions = TRANSACTIONS_MOCK.filter(
      (transaction) => transaction.customerId === customerId
    );

    return of(transactions).pipe(delay(250));
  }

  getTransactionsByAccountId(accountId: string): Observable<Transaction[]> {
    const transactions = TRANSACTIONS_MOCK.filter(
      (transaction) => transaction.accountId === accountId
    );

    return of(transactions).pipe(delay(250));
  }
}
