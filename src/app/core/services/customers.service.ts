import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

import { CUSTOMERS_MOCK } from '../mocks/customers.mock';
import { Customer } from '../models/customer.models';

@Injectable({
  providedIn: 'root'
})
export class CustomersService {
  getCustomers(): Observable<Customer[]> {
    return of(CUSTOMERS_MOCK).pipe(delay(350));
  }

  getCustomerById(customerId: string): Observable<Customer | undefined> {
    const customer = CUSTOMERS_MOCK.find((item) => item.id === customerId);

    return of(customer).pipe(delay(250));
  }
}
