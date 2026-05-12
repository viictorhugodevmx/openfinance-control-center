import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { AuthService } from '../../core/auth/auth.service';
import { AppConfigService } from '../../core/services/app-config.service';

interface NavigationItem {
  label: string;
  route: string;
  icon: string;
  description: string;
}

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss'
})
export class ShellComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  readonly appConfig = inject(AppConfigService);
  readonly session = this.authService.session;

  readonly navigationItems: NavigationItem[] = [
    {
      label: 'Dashboard',
      route: '/dashboard',
      icon: '⌁',
      description: 'Global overview'
    },
    {
      label: 'Customers',
      route: '/customers',
      icon: '◉',
      description: 'Client profiles'
    },
    {
      label: 'Accounts',
      route: '/accounts',
      icon: '▣',
      description: 'Connected banking'
    },
    {
      label: 'Transactions',
      route: '/transactions',
      icon: '↔',
      description: 'Financial activity'
    },
    {
      label: 'Cashflow',
      route: '/cashflow',
      icon: '∿',
      description: 'Money movement'
    },
    {
      label: 'Risk Center',
      route: '/risk',
      icon: '△',
      description: 'Alerts & scoring'
    },
    {
      label: 'Consent Center',
      route: '/consents',
      icon: '✓',
      description: 'Open finance access'
    },
    {
      label: 'Reports',
      route: '/reports',
      icon: '▤',
      description: 'Executive summaries'
    }
  ];

  logout(): void {
    this.authService.logout();
    this.router.navigateByUrl('/login');
  }
}
