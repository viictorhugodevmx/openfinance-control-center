import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  Account,
  AccountCurrency,
  AccountStatus,
  AccountType
} from '../../../../core/models/account.models';
import { AccountsService } from '../../../../core/services/accounts.service';

@Component({
  selector: 'app-accounts-page',
  imports: [RouterLink],
  templateUrl: './accounts-page.component.html',
  styleUrl: './accounts-page.component.scss'
})
export class AccountsPageComponent implements OnInit {
  private readonly accountsService = inject(AccountsService);

  readonly accounts = signal<Account[]>([]);
  readonly isLoading = signal(true);
  readonly searchTerm = signal('');
  readonly selectedStatus = signal<AccountStatus | 'all'>('all');
  readonly selectedCurrency = signal<AccountCurrency | 'all'>('all');
  readonly selectedType = signal<AccountType | 'all'>('all');

  readonly filteredAccounts = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const status = this.selectedStatus();
    const currency = this.selectedCurrency();
    const type = this.selectedType();

    return this.accounts().filter((account) => {
      const matchesTerm =
        !term ||
        account.customerName.toLowerCase().includes(term) ||
        account.bankName.toLowerCase().includes(term) ||
        account.accountNumberMask.toLowerCase().includes(term);

      const matchesStatus = status === 'all' || account.status === status;
      const matchesCurrency = currency === 'all' || account.currency === currency;
      const matchesType = type === 'all' || account.accountType === type;

      return matchesTerm && matchesStatus && matchesCurrency && matchesType;
    });
  });

  readonly totalAccounts = computed(() => this.accounts().length);

  readonly activeAccounts = computed(() => {
    return this.accounts().filter((account) => account.status === 'active').length;
  });

  readonly restrictedAccounts = computed(() => {
    return this.accounts().filter((account) => account.status === 'restricted').length;
  });

  readonly totalMxnBalance = computed(() => {
    return this.accounts()
      .filter((account) => account.currency === 'MXN')
      .reduce((total, account) => total + account.balance, 0);
  });

  ngOnInit(): void {
    this.loadAccounts();
  }

  updateSearchTerm(value: string): void {
    this.searchTerm.set(value);
  }

  updateStatus(value: string): void {
    this.selectedStatus.set(value as AccountStatus | 'all');
  }

  updateCurrency(value: string): void {
    this.selectedCurrency.set(value as AccountCurrency | 'all');
  }

  updateType(value: string): void {
    this.selectedType.set(value as AccountType | 'all');
  }

  formatMoney(value: number, currency: AccountCurrency): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0
    }).format(value);
  }

  formatDate(value: string): string {
    return new Intl.DateTimeFormat('es-MX', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(new Date(value));
  }

  getTypeLabel(type: AccountType): string {
    const labels: Record<AccountType, string> = {
      checking: 'Checking',
      savings: 'Savings',
      credit: 'Credit',
      investment: 'Investment'
    };

    return labels[type];
  }

  private loadAccounts(): void {
    this.isLoading.set(true);

    this.accountsService.getAccounts().subscribe({
      next: (accounts) => {
        this.accounts.set(accounts);
        this.isLoading.set(false);
      },
      error: () => {
        this.accounts.set([]);
        this.isLoading.set(false);
      }
    });
  }
}
