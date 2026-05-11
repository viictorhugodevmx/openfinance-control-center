import { Component } from '@angular/core';

interface DashboardMetric {
  label: string;
  value: string;
  trend: string;
  status: 'positive' | 'warning' | 'neutral';
}

interface ActivityItem {
  title: string;
  description: string;
  time: string;
  level: 'success' | 'warning' | 'info';
}

@Component({
  selector: 'app-dashboard-page',
  imports: [],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss'
})
export class DashboardPageComponent {
  readonly metrics: DashboardMetric[] = [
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
  ];

  readonly activities: ActivityItem[] = [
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
  ];
}
