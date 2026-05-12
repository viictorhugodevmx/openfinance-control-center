import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { RouterLink } from '@angular/router';

import { Customer } from '../../../../core/models/customer.models';
import { Transaction } from '../../../../core/models/transaction.models';
import { CustomersService } from '../../../../core/services/customers.service';
import { TransactionsService } from '../../../../core/services/transactions.service';

interface RiskAlert {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  source: 'customer' | 'transaction' | 'consent' | 'cashflow';
  customerId: string;
  customerName: string;
}

@Component({
  selector: 'app-risk-center-page',
  imports: [RouterLink],
  templateUrl: './risk-center-page.component.html',
  styleUrl: './risk-center-page.component.scss'
})
export class RiskCenterPageComponent implements OnInit {
  private readonly customersService = inject(CustomersService);
  private readonly transactionsService = inject(TransactionsService);

  readonly customers = signal<Customer[]>([]);
  readonly transactions = signal<Transaction[]>([]);
  readonly isLoading = signal(true);

  readonly highRiskCustomers = computed(() => {
    return this.customers().filter((customer) => customer.riskLevel === 'high');
  });

  readonly mediumRiskCustomers = computed(() => {
    return this.customers().filter((customer) => customer.riskLevel === 'medium');
  });

  readonly flaggedTransactions = computed(() => {
    return this.transactions().filter((transaction) => transaction.status === 'flagged');
  });

  readonly highRiskTransactions = computed(() => {
    return this.transactions().filter((transaction) => transaction.riskLevel === 'high');
  });

  readonly expiredOrRevokedConsents = computed(() => {
    return this.customers().filter((customer) =>
      ['expired', 'revoked'].includes(customer.consentStatus)
    );
  });

  readonly averageScore = computed(() => {
    if (!this.customers().length) {
      return 0;
    }

    const total = this.customers().reduce(
      (sum, customer) => sum + customer.financialScore,
      0
    );

    return Math.round(total / this.customers().length);
  });

  readonly totalRiskAlerts = computed(() => this.riskAlerts().length);

  readonly criticalAlerts = computed(() => {
    return this.riskAlerts().filter((alert) => alert.severity === 'high').length;
  });

  readonly riskAlerts = computed<RiskAlert[]>(() => {
    const alerts: RiskAlert[] = [];

    this.highRiskCustomers().forEach((customer) => {
      alerts.push({
        id: `risk_customer_${customer.id}`,
        title: 'High-risk customer profile',
        description: `${customer.name} has a financial score of ${customer.financialScore} and requires immediate review.`,
        severity: 'high',
        source: 'customer',
        customerId: customer.id,
        customerName: customer.name
      });
    });

    this.flaggedTransactions().forEach((transaction) => {
      alerts.push({
        id: `risk_transaction_${transaction.id}`,
        title: 'Flagged transaction detected',
        description: `${transaction.description} was flagged for ${transaction.customerName}.`,
        severity: transaction.riskLevel === 'high' ? 'high' : 'medium',
        source: 'transaction',
        customerId: transaction.customerId,
        customerName: transaction.customerName
      });
    });

    this.expiredOrRevokedConsents().forEach((customer) => {
      alerts.push({
        id: `risk_consent_${customer.id}`,
        title: 'Consent access issue',
        description: `${customer.name} has ${customer.consentStatus} consent, limiting data refresh and monitoring accuracy.`,
        severity: customer.consentStatus === 'revoked' ? 'high' : 'medium',
        source: 'consent',
        customerId: customer.id,
        customerName: customer.name
      });
    });

    this.customers()
      .filter((customer) => customer.monthlyOutflow > customer.monthlyInflow)
      .forEach((customer) => {
        alerts.push({
          id: `risk_cashflow_${customer.id}`,
          title: 'Negative cashflow pressure',
          description: `${customer.name} has monthly outflow greater than inflow.`,
          severity: 'high',
          source: 'cashflow',
          customerId: customer.id,
          customerName: customer.name
        });
      });

    return alerts;
  });

  readonly severityDistribution = computed(() => {
    const alerts = this.riskAlerts();

    return {
      high: alerts.filter((alert) => alert.severity === 'high').length,
      medium: alerts.filter((alert) => alert.severity === 'medium').length,
      low: alerts.filter((alert) => alert.severity === 'low').length
    };
  });

  ngOnInit(): void {
    this.loadRiskData();
  }

  formatMoney(value: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      maximumFractionDigits: 0
    }).format(value);
  }

  getRiskScoreLabel(score: number): string {
    if (score >= 80) {
      return 'Healthy portfolio';
    }

    if (score >= 65) {
      return 'Moderate monitoring';
    }

    return 'High attention required';
  }

  private loadRiskData(): void {
    this.isLoading.set(true);

    forkJoin({
      customers: this.customersService.getCustomers(),
      transactions: this.transactionsService.getTransactions()
    }).subscribe({
      next: ({ customers, transactions }) => {
        this.customers.set(customers);
        this.transactions.set(transactions);
        this.isLoading.set(false);
      },
      error: () => {
        this.customers.set([]);
        this.transactions.set([]);
        this.isLoading.set(false);
      }
    });
  }
}
