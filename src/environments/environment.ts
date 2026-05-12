export type ApiMode = 'mock' | 'sandbox';

export const environment = {
  production: false,
  apiMode: 'mock' as ApiMode,
  openFinanceApiBaseUrl: 'https://api.openfinance-sandbox.local',
  appName: 'OpenFinance Control Center'
};
