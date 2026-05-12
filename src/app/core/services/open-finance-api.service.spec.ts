import { TestBed } from '@angular/core/testing';

import { OpenFinanceApiService } from './open-finance-api.service';

describe('OpenFinanceApiService', () => {
  let service: OpenFinanceApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OpenFinanceApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
