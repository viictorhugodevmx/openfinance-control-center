import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CustomerConsentStatus } from '../../../../core/models/customer.models';
import { Consent, ConsentScope } from '../../../../core/models/consent.models';
import { ConsentsService } from '../../../../core/services/consents.service';

@Component({
  selector: 'app-consents-page',
  imports: [RouterLink],
  templateUrl: './consents-page.component.html',
  styleUrl: './consents-page.component.scss'
})
export class ConsentsPageComponent implements OnInit {
  private readonly consentsService = inject(ConsentsService);

  readonly consents = signal<Consent[]>([]);
  readonly isLoading = signal(true);
  readonly searchTerm = signal('');
  readonly selectedStatus = signal<CustomerConsentStatus | 'all'>('all');

  readonly filteredConsents = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const status = this.selectedStatus();

    return this.consents().filter((consent) => {
      const matchesTerm =
        !term ||
        consent.customerName.toLowerCase().includes(term) ||
        consent.provider.toLowerCase().includes(term) ||
        consent.scopes.some((scope) => scope.toLowerCase().includes(term));

      const matchesStatus = status === 'all' || consent.status === status;

      return matchesTerm && matchesStatus;
    });
  });

  readonly totalConsents = computed(() => this.consents().length);

  readonly activeConsents = computed(() => {
    return this.consents().filter((consent) => consent.status === 'active').length;
  });

  readonly blockedConsents = computed(() => {
    return this.consents().filter((consent) =>
      ['expired', 'revoked'].includes(consent.status)
    ).length;
  });

  readonly pendingConsents = computed(() => {
    return this.consents().filter((consent) => consent.status === 'pending').length;
  });

  readonly consentHealth = computed(() => {
    if (!this.consents().length) {
      return 0;
    }

    return Math.round((this.activeConsents() / this.consents().length) * 100);
  });

  ngOnInit(): void {
    this.loadConsents();
  }

  updateSearchTerm(value: string): void {
    this.searchTerm.set(value);
  }

  updateStatus(value: string): void {
    this.selectedStatus.set(value as CustomerConsentStatus | 'all');
  }

  formatDate(value: string | null): string {
    if (!value) {
      return 'Not synced yet';
    }

    return new Intl.DateTimeFormat('es-MX', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(new Date(value));
  }

  getScopeLabel(scope: ConsentScope): string {
    const labels: Record<ConsentScope, string> = {
      accounts: 'Accounts',
      balances: 'Balances',
      transactions: 'Transactions',
      identity: 'Identity',
      risk_analysis: 'Risk analysis'
    };

    return labels[scope];
  }

  getDaysToExpire(value: string): number {
    const today = new Date();
    const expirationDate = new Date(value);
    const diff = expirationDate.getTime() - today.getTime();

    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  private loadConsents(): void {
    this.isLoading.set(true);

    this.consentsService.getConsents().subscribe({
      next: (consents) => {
        this.consents.set(consents);
        this.isLoading.set(false);
      },
      error: () => {
        this.consents.set([]);
        this.isLoading.set(false);
      }
    });
  }
}
