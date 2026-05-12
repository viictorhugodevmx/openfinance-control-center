import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Customer } from '../../../../core/models/customer.models';
import { CustomersService } from '../../../../core/services/customers.service';

@Component({
  selector: 'app-customer-detail-page',
  imports: [RouterLink],
  templateUrl: './customer-detail-page.component.html',
  styleUrl: './customer-detail-page.component.scss'
})
export class CustomerDetailPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly customersService = inject(CustomersService);

  readonly customer = signal<Customer | null>(null);
  readonly isLoading = signal(true);

  readonly netCashflow = computed(() => {
    const currentCustomer = this.customer();

    if (!currentCustomer) {
      return 0;
    }

    return currentCustomer.monthlyInflow - currentCustomer.monthlyOutflow;
  });

  readonly cashflowStatus = computed(() => {
    const net = this.netCashflow();

    if (net > 100000) {
      return 'Healthy surplus';
    }

    if (net >= 0) {
      return 'Stable balance';
    }

    return 'Negative pressure';
  });

  readonly riskMessage = computed(() => {
    const currentCustomer = this.customer();

    if (!currentCustomer) {
      return '';
    }

    const messages = {
      low: 'Customer shows stable behavior, strong score and low operational risk.',
      medium: 'Customer requires monitoring due to moderate financial pressure or consent dependency.',
      high: 'Customer needs immediate review due to financial stress, low score or consent issues.'
    };

    return messages[currentCustomer.riskLevel];
  });

  ngOnInit(): void {
    const customerId = this.route.snapshot.paramMap.get('id');

    if (!customerId) {
      this.isLoading.set(false);
      return;
    }

    this.loadCustomer(customerId);
  }

  formatMoney(value: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0
    }).format(value);
  }

  formatDate(value: string): string {
    return new Intl.DateTimeFormat('es-MX', {
      dateStyle: 'full',
      timeStyle: 'short'
    }).format(new Date(value));
  }

  private loadCustomer(customerId: string): void {
    this.isLoading.set(true);

    this.customersService.getCustomerById(customerId).subscribe({
      next: (customer) => {
        this.customer.set(customer ?? null);
        this.isLoading.set(false);
      },
      error: () => {
        this.customer.set(null);
        this.isLoading.set(false);
      }
    });
  }
}
