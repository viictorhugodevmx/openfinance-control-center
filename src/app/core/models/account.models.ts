export type AccountType = 'checking' | 'savings' | 'credit' | 'investment';

export type AccountStatus = 'active' | 'sync_pending' | 'restricted' | 'closed';

export type AccountCurrency = 'MXN' | 'USD';

export interface Account {
  id: string;
  customerId: string;
  customerName: string;
  bankName: string;
  accountType: AccountType;
  accountNumberMask: string;
  currency: AccountCurrency;
  balance: number;
  availableBalance: number;
  status: AccountStatus;
  lastSyncAt: string;
}
