import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../../../core/auth/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [FormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly email = signal('admin@openfinance.test');
  readonly password = signal('admin123');
  readonly errorMessage = signal('');

  readonly canSubmit = computed(() => {
    return this.email().trim().length > 0 && this.password().trim().length > 0;
  });

  readonly demoUsers = [
    {
      label: 'Admin',
      email: 'admin@openfinance.test',
      password: 'admin123',
      role: 'Full access'
    },
    {
      label: 'Analyst',
      email: 'analyst@openfinance.test',
      password: 'analyst123',
      role: 'Customer intelligence'
    },
    {
      label: 'Risk',
      email: 'risk@openfinance.test',
      password: 'risk123',
      role: 'Risk monitoring'
    }
  ];

  constructor() {
    if (this.authService.isAuthenticated()) {
      this.router.navigateByUrl('/dashboard');
    }
  }

  updateEmail(value: string): void {
    this.email.set(value);
    this.errorMessage.set('');
  }

  updatePassword(value: string): void {
    this.password.set(value);
    this.errorMessage.set('');
  }

  useDemoUser(email: string, password: string): void {
    this.email.set(email);
    this.password.set(password);
    this.errorMessage.set('');
  }

  login(): void {
    if (!this.canSubmit()) {
      this.errorMessage.set('Enter your email and password.');
      return;
    }

    const isValid = this.authService.login({
      email: this.email(),
      password: this.password()
    });

    if (!isValid) {
      this.errorMessage.set('Invalid credentials. Try one of the demo users.');
      return;
    }

    this.router.navigateByUrl('/dashboard');
  }
}
