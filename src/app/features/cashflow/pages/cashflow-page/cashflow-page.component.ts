import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  Transaction,
  TransactionCategory
} from '../../../../core/models/transaction.models';
import { TransactionsService } from '../../../../core/services/transactions.service';

interface CategorySummary {
  category: TransactionCategory;
  label: string;
  total: number;
  percentage: number;
}

interface CustomerCashflowSummary {
  customerId: string;
  customerName: string;
  income: number;
  expense: number;
  net: number;
  status: 'healthy' | 'stable' | 'pressure';
}

@Component({
  selector: 'app-cashflow-page',
  imports: [RouterLink],
  templateUrl: './cashflow-page.component.html',
  styleUrl: './cashflow-page.component.scss'
})
export class CashflowPageComponent implements OnInit {
  private readonly transactionsService = inject(TransactionsService);

  readonly transactions = signal<Transaction[]>([]);
  readonly isLoading = signal(true);

  readonly mxnTransactions = computed(() => {
    return this.transactions().filter((transaction) => transaction.currency === 'MXN');
  });

  readonly totalIncome = computed(() => {
    return this.mxnTransactions()
      .filter((transaction) => transaction.type === 'income')
      .reduce((total, transaction) => total + transaction.amount, 0);
  });

  readonly totalExpense = computed(() => {
    return this.mxnTransactions()
      .filter((transaction) => transaction.type === 'expense')
      .reduce((total, transaction) => total + transaction.amount, 0);
  });

  readonly netCashflow = computed(() => {
    return this.totalIncome() - this.totalExpense();
  });

  readonly expenseRatio = computed(() => {
    if (!this.totalIncome()) {
      return 0;
    }

    return Math.round((this.totalExpense() / this.totalIncome()) * 100);
  });

  readonly topExpenseCategories = computed<CategorySummary[]>(() => {
    const expenses = this.mxnTransactions().filter(
      (transaction) => transaction.type === 'expense'
    );

    const totalExpense = expenses.reduce(
      (total, transaction) => total + transaction.amount,
      0
    );

    const grouped = expenses.reduce((acc, transaction) => {
      acc[transaction.category] = (acc[transaction.category] ?? 0) + transaction.amount;
      return acc;
    }, {} as Record<TransactionCategory, number>);

    return Object.entries(grouped)
      .map(([category, total]) => ({
        category: category as TransactionCategory,
        label: this.getCategoryLabel(category as TransactionCategory),
        total,
        percentage: totalExpense ? Math.round((total / totalExpense) * 100) : 0
      }))
      .sort((a, b) => b.total - a.total);
  });

  readonly customerCashflow = computed<CustomerCashflowSummary[]>(() => {
    const grouped = new Map<string, CustomerCashflowSummary>();

    this.mxnTransactions().forEach((transaction) => {
      const current = grouped.get(transaction.customerId) ?? {
        customerId: transaction.customerId,
        customerName: transaction.customerName,
        income: 0,
        expense: 0,
        net: 0,
        status: 'stable' as const
      };

      if (transaction.type === 'income') {
        current.income += transaction.amount;
      } else {
        current.expense += transaction.amount;
      }

      current.net = current.income - current.expense;
      current.status = this.resolveCashflowStatus(current.net, current.income);

      grouped.set(transaction.customerId, current);
    });

    return Array.from(grouped.values()).sort((a, b) => a.net - b.net);
  });

  readonly pressureCustomers = computed(() => {
    return this.customerCashflow().filter((customer) => customer.status === 'pressure').length;
  });

  readonly inflowPercentage = computed(() => {
    const total = this.totalIncome() + this.totalExpense();

    if (!total) {
      return 0;
    }

    return Math.round((this.totalIncome() / total) * 100);
  });

  readonly outflowPercentage = computed(() => {
    const total = this.totalIncome() + this.totalExpense();

    if (!total) {
      return 0;
    }

    return Math.round((this.totalExpense() / total) * 100);
  });

  ngOnInit(): void {
    this.loadTransactions();
  }

  formatMoney(value: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0
    }).format(value);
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

  getCategoryWidth(percentage: number): string {
    return `${Math.max(percentage, 8)}%`;
  }

  getFlowWidth(value: number): string {
    return `${Math.max(value, 8)}%`;
  }

  private resolveCashflowStatus(
    net: number,
    income: number
  ): CustomerCashflowSummary['status'] {
    if (net < 0) {
      return 'pressure';
    }

    if (income > 0 && net / income > 0.35) {
      return 'healthy';
    }

    return 'stable';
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
