import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { RouterLink } from '@angular/router';

import { Account } from '../../../../core/models/account.models';
import { Consent } from '../../../../core/models/consent.models';
import { Customer } from '../../../../core/models/customer.models';
import { Transaction } from '../../../../core/models/transaction.models';
import { AccountsService } from '../../../../core/services/accounts.service';
import { ConsentsService } from '../../../../core/services/consents.service';
import { CustomersService } from '../../../../core/services/customers.service';
import { TransactionsService } from '../../../../core/services/transactions.service';

interface ReportCard {
  title: string;
  description: string;
  type: 'customer' | 'risk' | 'cashflow' | 'consent' | 'accounts';
  metric: string;
  status: 'ready' | 'attention' | 'blocked';
}

@Component({
  selector: 'app-reports-page',
  imports: [RouterLink],
  templateUrl: './reports-page.component.html',
  styleUrl: './reports-page.component.scss'
})
export class ReportsPageComponent implements OnInit {
  private readonly customersService = inject(CustomersService);
  private readonly accountsService = inject(AccountsService);
  private readonly transactionsService = inject(TransactionsService);
  private readonly consentsService = inject(ConsentsService);

  readonly customers = signal<Customer[]>([]);
  readonly accounts = signal<Account[]>([]);
  readonly transactions = signal<Transaction[]>([]);
  readonly consents = signal<Consent[]>([]);
  readonly isLoading = signal(true);

  readonly selectedReport = signal<ReportCard | null>(null);

  readonly totalMxnBalance = computed(() => {
    return this.accounts()
      .filter((account) => account.currency === 'MXN')
      .reduce((total, account) => total + account.balance, 0);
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

  readonly highRiskCustomers = computed(() => {
    return this.customers().filter((customer) => customer.riskLevel === 'high').length;
  });

  readonly activeConsentRatio = computed(() => {
    if (!this.consents().length) {
      return 0;
    }

    const active = this.consents().filter((consent) => consent.status === 'active').length;

    return Math.round((active / this.consents().length) * 100);
  });

  readonly reportCards = computed<ReportCard[]>(() => [
    {
      title: 'Customer Financial Summary',
      description:
        'Executive overview of customer portfolio, financial scores and connected profile coverage.',
      type: 'customer',
      metric: `${this.customers().length} customers`,
      status: 'ready'
    },
    {
      title: 'Risk Summary',
      description:
        'High-risk customers, flagged transactions, consent issues and cashflow pressure signals.',
      type: 'risk',
      metric: `${this.highRiskCustomers()} high risk`,
      status: this.highRiskCustomers() > 0 ? 'attention' : 'ready'
    },
    {
      title: 'Cashflow Report',
      description:
        'Income, expenses, net MXN cashflow and customer-level liquidity interpretation.',
      type: 'cashflow',
      metric: this.formatMoney(this.totalIncomeMxn() - this.totalExpenseMxn()),
      status: this.totalIncomeMxn() - this.totalExpenseMxn() < 0 ? 'attention' : 'ready'
    },
    {
      title: 'Consent Status Report',
      description:
        'Open finance permission health, active consents, blocked access and pending approvals.',
      type: 'consent',
      metric: `${this.activeConsentRatio()}% health`,
      status: this.activeConsentRatio() < 75 ? 'attention' : 'ready'
    },
    {
      title: 'Accounts Coverage Report',
      description:
        'Connected account status, balances, currency coverage and sync readiness.',
      type: 'accounts',
      metric: `${this.accounts().length} accounts`,
      status: 'ready'
    }
  ]);

  ngOnInit(): void {
    this.loadReportsData();
  }

  selectReport(report: ReportCard): void {
    this.selectedReport.set(report);
  }

  simulateExport(report: ReportCard): void {
    this.selectedReport.set(report);
  }

  formatMoney(value: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0
    }).format(value);
  }

  private loadReportsData(): void {
    this.isLoading.set(true);

    forkJoin({
      customers: this.customersService.getCustomers(),
      accounts: this.accountsService.getAccounts(),
      transactions: this.transactionsService.getTransactions(),
      consents: this.consentsService.getConsents()
    }).subscribe({
      next: ({ customers, accounts, transactions, consents }) => {
        this.customers.set(customers);
        this.accounts.set(accounts);
        this.transactions.set(transactions);
        this.consents.set(consents);
        this.selectedReport.set(this.reportCards()[0]);
        this.isLoading.set(false);
      },
      error: () => {
        this.customers.set([]);
        this.accounts.set([]);
        this.transactions.set([]);
        this.consents.set([]);
        this.selectedReport.set(null);
        this.isLoading.set(false);
      }
    });
  }
}
