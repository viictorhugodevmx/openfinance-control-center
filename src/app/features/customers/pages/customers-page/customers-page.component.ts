import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  Customer,
  CustomerConsentStatus,
  CustomerRiskLevel,
  CustomerSegment
} from '../../../../core/models/customer.models';
import { CustomersService } from '../../../../core/services/customers.service';

@Component({
  selector: 'app-customers-page',
  imports: [RouterLink],
  templateUrl: './customers-page.component.html',
  styleUrl: './customers-page.component.scss'
})
export class CustomersPageComponent implements OnInit {
  private readonly customersService = inject(CustomersService);

  readonly customers = signal<Customer[]>([]);
  readonly isLoading = signal(true);
  readonly searchTerm = signal('');
  readonly selectedRisk = signal<CustomerRiskLevel | 'all'>('all');
  readonly selectedConsent = signal<CustomerConsentStatus | 'all'>('all');

  readonly filteredCustomers = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const risk = this.selectedRisk();
    const consent = this.selectedConsent();

    return this.customers().filter((customer) => {
      const matchesTerm =
        !term ||
        customer.name.toLowerCase().includes(term) ||
        customer.email.toLowerCase().includes(term) ||
        customer.segment.toLowerCase().includes(term);

      const matchesRisk = risk === 'all' || customer.riskLevel === risk;
      const matchesConsent = consent === 'all' || customer.consentStatus === consent;

      return matchesTerm && matchesRisk && matchesConsent;
    });
  });

  readonly totalCustomers = computed(() => this.customers().length);

  readonly highRiskCustomers = computed(() => {
    return this.customers().filter((customer) => customer.riskLevel === 'high').length;
  });

  readonly activeConsents = computed(() => {
    return this.customers().filter((customer) => customer.consentStatus === 'active').length;
  });

  readonly avgScore = computed(() => {
    if (!this.customers().length) {
      return 0;
    }

    const total = this.customers().reduce(
      (sum, customer) => sum + customer.financialScore,
      0
    );

    return Math.round(total / this.customers().length);
  });

  ngOnInit(): void {
    this.loadCustomers();
  }

  updateSearchTerm(value: string): void {
    this.searchTerm.set(value);
  }

  updateRisk(value: string): void {
    this.selectedRisk.set(value as CustomerRiskLevel | 'all');
  }

  updateConsent(value: string): void {
    this.selectedConsent.set(value as CustomerConsentStatus | 'all');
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
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(new Date(value));
  }

  getSegmentLabel(segment: CustomerSegment): string {
    const labels: Record<CustomerSegment, string> = {
      personal: 'Personal',
      business: 'Business',
      premium: 'Premium',
      enterprise: 'Enterprise'
    };

    return labels[segment];
  }

  private loadCustomers(): void {
    this.isLoading.set(true);

    this.customersService.getCustomers().subscribe({
      next: (customers) => {
        this.customers.set(customers);
        this.isLoading.set(false);
      },
      error: () => {
        this.customers.set([]);
        this.isLoading.set(false);
      }
    });
  }
}
