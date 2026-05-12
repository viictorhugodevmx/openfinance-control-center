import { Account } from '../models/account.models';

export const ACCOUNTS_MOCK: Account[] = [
  {
    id: 'acc_001',
    customerId: 'cus_001',
    customerName: 'Mariana López',
    bankName: 'Bankaool Digital',
    accountType: 'checking',
    accountNumberMask: '•••• 2040',
    currency: 'MXN',
    balance: 245000,
    availableBalance: 238500,
    status: 'active',
    lastSyncAt: '2026-05-10T18:30:00Z'
  },
  {
    id: 'acc_002',
    customerId: 'cus_001',
    customerName: 'Mariana López',
    bankName: 'Norte Bank',
    accountType: 'savings',
    accountNumberMask: '•••• 8891',
    currency: 'MXN',
    balance: 510000,
    availableBalance: 510000,
    status: 'active',
    lastSyncAt: '2026-05-10T17:45:00Z'
  },
  {
    id: 'acc_003',
    customerId: 'cus_002',
    customerName: 'Grupo Norte Retail',
    bankName: 'Bankaool Empresas',
    accountType: 'checking',
    accountNumberMask: '•••• 1188',
    currency: 'MXN',
    balance: 1850000,
    availableBalance: 1710000,
    status: 'active',
    lastSyncAt: '2026-05-10T13:55:00Z'
  },
  {
    id: 'acc_004',
    customerId: 'cus_002',
    customerName: 'Grupo Norte Retail',
    bankName: 'Global Treasury Bank',
    accountType: 'credit',
    accountNumberMask: '•••• 7720',
    currency: 'USD',
    balance: -18500,
    availableBalance: 42000,
    status: 'restricted',
    lastSyncAt: '2026-05-09T20:10:00Z'
  },
  {
    id: 'acc_005',
    customerId: 'cus_003',
    customerName: 'Carlos Méndez',
    bankName: 'Bankaool Digital',
    accountType: 'checking',
    accountNumberMask: '•••• 1133',
    currency: 'MXN',
    balance: 8200,
    availableBalance: 6200,
    status: 'sync_pending',
    lastSyncAt: '2026-05-08T09:20:00Z'
  },
  {
    id: 'acc_006',
    customerId: 'cus_004',
    customerName: 'Aurea Logistics SA',
    bankName: 'Enterprise Bank MX',
    accountType: 'checking',
    accountNumberMask: '•••• 0091',
    currency: 'MXN',
    balance: 3740000,
    availableBalance: 3610000,
    status: 'active',
    lastSyncAt: '2026-05-10T11:40:00Z'
  },
  {
    id: 'acc_007',
    customerId: 'cus_004',
    customerName: 'Aurea Logistics SA',
    bankName: 'Global Treasury Bank',
    accountType: 'investment',
    accountNumberMask: '•••• 6502',
    currency: 'USD',
    balance: 142000,
    availableBalance: 142000,
    status: 'active',
    lastSyncAt: '2026-05-10T10:15:00Z'
  },
  {
    id: 'acc_008',
    customerId: 'cus_006',
    customerName: 'Mercado Urbano MX',
    bankName: 'Norte Bank',
    accountType: 'checking',
    accountNumberMask: '•••• 2900',
    currency: 'MXN',
    balance: -42000,
    availableBalance: 0,
    status: 'restricted',
    lastSyncAt: '2026-05-06T08:55:00Z'
  }
];
