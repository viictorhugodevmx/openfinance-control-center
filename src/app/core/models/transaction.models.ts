export type TransactionType = 'income' | 'expense';

export type TransactionCategory =
  | 'payroll'
  | 'sales'
  | 'suppliers'
  | 'rent'
  | 'utilities'
  | 'taxes'
  | 'loan_payment'
  | 'transfer'
  | 'card_payment'
  | 'investment'
  | 'other';

export type TransactionRiskLevel = 'low' | 'medium' | 'high';

export type TransactionStatus = 'posted' | 'pending' | 'flagged' | 'reversed';

export interface Transaction {
  id: string;
  customerId: string;
  customerName: string;
  accountId: string;
  bankName: string;
  accountNumberMask: string;
  date: string;
  description: string;
  category: TransactionCategory;
  type: TransactionType;
  amount: number;
  currency: 'MXN' | 'USD';
  riskLevel: TransactionRiskLevel;
  status: TransactionStatus;
}
