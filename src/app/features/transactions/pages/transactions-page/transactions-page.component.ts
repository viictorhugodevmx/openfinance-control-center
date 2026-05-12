import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  Transaction,
  TransactionCategory,
  TransactionRiskLevel,
  TransactionStatus,
  TransactionType
} from '../../../../core/models/transaction.models';
import { TransactionsService } from '../../../../core/services/transactions.service';

@Component({
  selector: 'app-transactions-page',
  imports: [RouterLink],
  templateUrl: './transactions-page.component.html',
  styleUrl: './transactions-page.component.scss'
})
export class TransactionsPageComponent implements OnInit {
  private readonly transactionsService = inject(TransactionsService);

  readonly transactions = signal<Transaction[]>([]);
  readonly isLoading = signal(true);

  readonly searchTerm = signal('');
  readonly selectedType = signal<TransactionType | 'all'>('all');
  readonly selectedRisk = signal<TransactionRiskLevel | 'all'>('all');
  readonly selectedStatus = signal<TransactionStatus | 'all'>('all');
  readonly selectedCategory = signal<TransactionCategory | 'all'>('all');

  readonly filteredTransactions = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const type = this.selectedType();
    const risk = this.selectedRisk();
    const status = this.selectedStatus();
    const category = this.selectedCategory();

    return this.transactions().filter((transaction) => {
      const matchesTerm =
        !term ||
        transaction.customerName.toLowerCase().includes(term) ||
        transaction.bankName.toLowerCase().includes(term) ||
        transaction.description.toLowerCase().includes(term) ||
        transaction.category.toLowerCase().includes(term);

      const matchesType = type === 'all' || transaction.type === type;
      const matchesRisk = risk === 'all' || transaction.riskLevel === risk;
      const matchesStatus = status === 'all' || transaction.status === status;
      const matchesCategory = category === 'all' || transaction.category === category;

      return matchesTerm && matchesType && matchesRisk && matchesStatus && matchesCategory;
    });
  });

  readonly totalTransactions = computed(() => this.transactions().length);

  readonly postedTransactions = computed(() => {
    return this.transactions().filter((transaction) => transaction.status === 'posted').length;
  });

  readonly flaggedTransactions = computed(() => {
    return this.transactions().filter((transaction) => transaction.status === 'flagged').length;
  });

  readonly totalIncomeMxn = computed(() => {
    return this.transactions()
      .filter((transaction) => transaction.currency === 'MXN' && transaction.type === 'income')
      .reduce((total, transaction) => total + transaction.amount, 0);
  });

  readonly totalExpenseMxn = computed(() => {
    return this.transactions()
      .filter((transaction) => transaction.currency === 'MXN' && transaction.type === 'expense')
      .reduce((total, transaction) => total + transaction.amount, 0);
  });

  ngOnInit(): void {
    this.loadTransactions();
  }

  updateSearchTerm(value: string): void {
    this.searchTerm.set(value);
  }

  updateType(value: string): void {
    this.selectedType.set(value as TransactionType | 'all');
  }

  updateRisk(value: string): void {
    this.selectedRisk.set(value as TransactionRiskLevel | 'all');
  }

  updateStatus(value: string): void {
    this.selectedStatus.set(value as TransactionStatus | 'all');
  }

  updateCategory(value: string): void {
    this.selectedCategory.set(value as TransactionCategory | 'all');
  }

  formatMoney(value: number, currency: 'MXN' | 'USD'): string {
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

  getCategoryLabel(category: TransactionCategory): string {
    const labels: Record<TransactionCategory, string> = {
      payroll: 'Payroll',
      sales: 'Sales',
      suppliers: 'Suppliers',
      rent: 'Rent',
      utilities: 'Utilities',
      taxes: 'Taxes',
      loan_payment: 'Loan payment',
      transfer: 'Transfer',
      card_payment: 'Card payment',
      investment: 'Investment',
      other: 'Other'
    };

    return labels[category];
  }

  private loadTransactions(): void {
    this.isLoading.set(true);

    this.transactionsService.getTransactions().subscribe({
      next: (transactions) => {
        this.transactions.set(transactions);
        this.isLoading.set(false);
      },
      error: () => {
        this.transactions.set([]);
        this.isLoading.set(false);
      }
    });
  }
}
