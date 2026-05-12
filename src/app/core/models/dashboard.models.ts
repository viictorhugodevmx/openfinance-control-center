export type MetricStatus = 'positive' | 'warning' | 'neutral' | 'danger';

export type ActivityLevel = 'success' | 'warning' | 'info' | 'danger';

export interface DashboardMetric {
  label: string;
  value: string;
  trend: string;
  status: MetricStatus;
}

export interface ActivityItem {
  title: string;
  description: string;
  time: string;
  level: ActivityLevel;
}

export interface CashflowSnapshot {
  inflow: string;
  outflow: string;
  net: string;
  projectedBalance: string;
}

export interface RiskSnapshot {
  averageScore: number;
  highPriorityAlerts: number;
  summary: string;
}

export interface ConsentSnapshot {
  healthPercentage: number;
  activePermissionsLabel: string;
}

export interface DashboardOverview {
  metrics: DashboardMetric[];
  activities: ActivityItem[];
  cashflow: CashflowSnapshot;
  risk: RiskSnapshot;
  consent: ConsentSnapshot;
}
