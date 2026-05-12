import { Routes } from '@angular/router';

import { LoginPageComponent } from './features/auth/pages/login-page/login-page.component';
import { CustomerDetailPageComponent } from './features/customers/pages/customer-detail-page/customer-detail-page.component';
import { CustomersPageComponent } from './features/customers/pages/customers-page/customers-page.component';
import { DashboardPageComponent } from './features/dashboard/pages/dashboard-page/dashboard-page.component';
import { AccountsPageComponent } from './features/accounts/pages/accounts-page/accounts-page.component';
import { TransactionsPageComponent } from './features/transactions/pages/transactions-page/transactions-page.component';
import { CashflowPageComponent } from './features/cashflow/pages/cashflow-page/cashflow-page.component';
import { RiskCenterPageComponent } from './features/risk/pages/risk-center-page/risk-center-page.component';
import { ConsentsPageComponent } from './features/consents/pages/consents-page/consents-page.component';
import { ReportsPageComponent } from './features/reports/pages/reports-page/reports-page.component';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { ShellComponent } from './layout/shell/shell.component';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginPageComponent
  },
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard'
      },
      {
        path: 'dashboard',
        component: DashboardPageComponent,
        canActivate: [roleGuard],
        data: {
          roles: ['admin', 'analyst', 'risk']
        }
      },
      {
        path: 'customers',
        component: CustomersPageComponent,
        canActivate: [roleGuard],
        data: {
          roles: ['admin', 'analyst', 'risk']
        }
      },
      {
        path: 'customers/:id',
        component: CustomerDetailPageComponent,
        canActivate: [roleGuard],
        data: {
          roles: ['admin', 'analyst', 'risk']
        }
      },
      {
        path: 'accounts',
        component: AccountsPageComponent,
        canActivate: [roleGuard],
        data: {
          roles: ['admin', 'analyst', 'risk']
        }
      },
      {
        path: 'transactions',
        component: TransactionsPageComponent,
        canActivate: [roleGuard],
        data: {
          roles: ['admin', 'analyst', 'risk']
        }
      },
      {
        path: 'cashflow',
        component: CashflowPageComponent,
        canActivate: [roleGuard],
        data: {
          roles: ['admin', 'analyst', 'risk']
        }
      },
      {
        path: 'risk',
        component: RiskCenterPageComponent,
        canActivate: [roleGuard],
        data: {
          roles: ['admin', 'analyst', 'risk']
        }
      },
      {
        path: 'consents',
        component: ConsentsPageComponent,
        canActivate: [roleGuard],
        data: {
          roles: ['admin', 'analyst', 'risk']
        }
      },
      {
        path: 'reports',
        component: ReportsPageComponent,
        canActivate: [roleGuard],
        data: {
          roles: ['admin', 'analyst', 'risk']
        }
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
