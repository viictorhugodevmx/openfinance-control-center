export type CustomerSegment = 'personal' | 'business' | 'premium' | 'enterprise';

export type CustomerRiskLevel = 'low' | 'medium' | 'high';

export type CustomerConsentStatus = 'active' | 'expired' | 'revoked' | 'pending';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  segment: CustomerSegment;
  riskLevel: CustomerRiskLevel;
  financialScore: number;
  consentStatus: CustomerConsentStatus;
  connectedAccounts: number;
  monthlyInflow: number;
  monthlyOutflow: number;
  lastActivityAt: string;
}
