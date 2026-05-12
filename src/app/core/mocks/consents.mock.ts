import { Consent } from '../models/consent.models';

export const CONSENTS_MOCK: Consent[] = [
  {
    id: 'con_001',
    customerId: 'cus_001',
    customerName: 'Mariana López',
    status: 'active',
    provider: 'Bankaool Digital',
    scopes: ['identity', 'accounts', 'balances', 'transactions', 'risk_analysis'],
    createdAt: '2026-04-10T10:15:00Z',
    expiresAt: '2026-07-10T10:15:00Z',
    lastSyncAt: '2026-05-10T18:30:00Z'
  },
  {
    id: 'con_002',
    customerId: 'cus_002',
    customerName: 'Grupo Norte Retail',
    status: 'active',
    provider: 'Bankaool Empresas',
    scopes: ['identity', 'accounts', 'balances', 'transactions'],
    createdAt: '2026-04-18T09:00:00Z',
    expiresAt: '2026-07-18T09:00:00Z',
    lastSyncAt: '2026-05-10T13:55:00Z'
  },
  {
    id: 'con_003',
    customerId: 'cus_003',
    customerName: 'Carlos Méndez',
    status: 'expired',
    provider: 'Bankaool Digital',
    scopes: ['identity', 'accounts', 'transactions'],
    createdAt: '2026-01-20T12:20:00Z',
    expiresAt: '2026-04-20T12:20:00Z',
    lastSyncAt: '2026-04-19T22:15:00Z'
  },
  {
    id: 'con_004',
    customerId: 'cus_004',
    customerName: 'Aurea Logistics SA',
    status: 'active',
    provider: 'Enterprise Bank MX',
    scopes: ['identity', 'accounts', 'balances', 'transactions', 'risk_analysis'],
    createdAt: '2026-03-28T08:30:00Z',
    expiresAt: '2026-06-28T08:30:00Z',
    lastSyncAt: '2026-05-10T11:40:00Z'
  },
  {
    id: 'con_005',
    customerId: 'cus_005',
    customerName: 'Fernanda Ruiz',
    status: 'pending',
    provider: 'Bankaool Digital',
    scopes: ['identity', 'accounts'],
    createdAt: '2026-05-07T16:10:00Z',
    expiresAt: '2026-08-07T16:10:00Z',
    lastSyncAt: null
  },
  {
    id: 'con_006',
    customerId: 'cus_006',
    customerName: 'Mercado Urbano MX',
    status: 'revoked',
    provider: 'Norte Bank',
    scopes: ['identity', 'accounts', 'balances', 'transactions'],
    createdAt: '2026-02-15T09:20:00Z',
    expiresAt: '2026-05-15T09:20:00Z',
    lastSyncAt: '2026-05-05T18:40:00Z'
  }
];
