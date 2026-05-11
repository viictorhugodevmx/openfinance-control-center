import { Routes } from '@angular/router';

import { ShellComponent } from './layout/shell/shell.component';
import { DashboardPageComponent } from './features/dashboard/pages/dashboard-page/dashboard-page.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard'
      },
      {
        path: 'dashboard',
        component: DashboardPageComponent
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
