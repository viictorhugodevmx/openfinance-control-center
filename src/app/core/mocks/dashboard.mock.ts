import { DashboardOverview } from '../models/dashboard.models';

export const DASHBOARD_OVERVIEW_MOCK: DashboardOverview = {
  metrics: [
    {
      label: 'Connected customers',
      value: '1,284',
      trend: '+12.4% this month',
      status: 'positive'
    },
    {
      label: 'Linked accounts',
      value: '3,902',
      trend: '96% healthy sync',
      status: 'positive'
    },
    {
      label: 'Monthly inflow',
      value: '$18.7M',
      trend: '+8.1% vs last month',
      status: 'positive'
    },
    {
      label: 'Risk alerts',
      value: '42',
      trend: '9 high priority',
      status: 'warning'
    }
  ],
  activities: [
    {
      title: 'Consent renewed',
      description: 'Cliente empresarial actualizó permisos de cuentas y transacciones.',
      time: '5 min ago',
      level: 'success'
    },
    {
      title: 'Cashflow anomaly detected',
      description: 'Egreso inusual detectado en cuenta PyME.',
      time: '18 min ago',
      level: 'warning'
    },
    {
      title: 'New customer connected',
      description: 'Nuevo perfil conectado vía open finance sandbox.',
      time: '31 min ago',
      level: 'info'
    }
  ],
  cashflow: {
    inflow: '$18.7M',
    outflow: '$12.5M',
    net: '$6.2M',
    projectedBalance: '$24.1M'
  },
  risk: {
    averageScore: 78,
    highPriorityAlerts: 9,
    summary:
      '9 customers require immediate review due to unusual expenses, irregular income or expired consent.'
  },
  consent: {
    healthPercentage: 94,
    activePermissionsLabel: 'Active permissions across connected accounts'
  }
};
