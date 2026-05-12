import { CustomerConsentStatus } from './customer.models';

export type ConsentScope =
  | 'accounts'
  | 'balances'
  | 'transactions'
  | 'identity'
  | 'risk_analysis';

export interface Consent {
  id: string;
  customerId: string;
  customerName: string;
  status: CustomerConsentStatus;
  provider: string;
  scopes: ConsentScope[];
  createdAt: string;
  expiresAt: string;
  lastSyncAt: string | null;
}
