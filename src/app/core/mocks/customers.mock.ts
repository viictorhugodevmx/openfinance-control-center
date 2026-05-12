import { Customer } from '../models/customer.models';

export const CUSTOMERS_MOCK: Customer[] = [
  {
    id: 'cus_001',
    name: 'Mariana López',
    email: 'mariana.lopez@demo.mx',
    phone: '+52 55 1188 2040',
    segment: 'premium',
    riskLevel: 'low',
    financialScore: 91,
    consentStatus: 'active',
    connectedAccounts: 4,
    monthlyInflow: 184000,
    monthlyOutflow: 92000,
    lastActivityAt: '2026-05-10T18:32:00Z'
  },
  {
    id: 'cus_002',
    name: 'Grupo Norte Retail',
    email: 'finance@gruponorte.mx',
    phone: '+52 81 4412 8800',
    segment: 'business',
    riskLevel: 'medium',
    financialScore: 74,
    consentStatus: 'active',
    connectedAccounts: 8,
    monthlyInflow: 1280000,
    monthlyOutflow: 1015000,
    lastActivityAt: '2026-05-10T14:08:00Z'
  },
  {
    id: 'cus_003',
    name: 'Carlos Méndez',
    email: 'carlos.mendez@demo.mx',
    phone: '+52 33 9001 1133',
    segment: 'personal',
    riskLevel: 'high',
    financialScore: 48,
    consentStatus: 'expired',
    connectedAccounts: 2,
    monthlyInflow: 42000,
    monthlyOutflow: 51500,
    lastActivityAt: '2026-05-09T21:20:00Z'
  },
  {
    id: 'cus_004',
    name: 'Aurea Logistics SA',
    email: 'treasury@aurealogistics.mx',
    phone: '+52 55 7731 0091',
    segment: 'enterprise',
    riskLevel: 'low',
    financialScore: 88,
    consentStatus: 'active',
    connectedAccounts: 12,
    monthlyInflow: 5750000,
    monthlyOutflow: 4210000,
    lastActivityAt: '2026-05-08T11:45:00Z'
  },
  {
    id: 'cus_005',
    name: 'Fernanda Ruiz',
    email: 'fernanda.ruiz@demo.mx',
    phone: '+52 55 4022 1199',
    segment: 'personal',
    riskLevel: 'medium',
    financialScore: 67,
    consentStatus: 'pending',
    connectedAccounts: 1,
    monthlyInflow: 68000,
    monthlyOutflow: 60400,
    lastActivityAt: '2026-05-07T16:10:00Z'
  },
  {
    id: 'cus_006',
    name: 'Mercado Urbano MX',
    email: 'ops@mercadourbano.mx',
    phone: '+52 55 8844 2900',
    segment: 'business',
    riskLevel: 'high',
    financialScore: 52,
    consentStatus: 'revoked',
    connectedAccounts: 5,
    monthlyInflow: 930000,
    monthlyOutflow: 1012000,
    lastActivityAt: '2026-05-06T09:04:00Z'
  }
];
