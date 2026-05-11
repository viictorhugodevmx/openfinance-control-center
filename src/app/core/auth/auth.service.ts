import { Injectable, signal } from '@angular/core';

import { AuthSession, AuthUser, LoginCredentials } from '../models/auth.models';

const AUTH_STORAGE_KEY = 'openfinance_auth_session';

const FAKE_USERS: Array<AuthUser & { password: string }> = [
  {
    id: 'usr_admin_001',
    name: 'Admin OpenFinance',
    email: 'admin@openfinance.test',
    password: 'admin123',
    role: 'admin',
    avatarInitials: 'AD'
  },
  {
    id: 'usr_analyst_001',
    name: 'Ana Analyst',
    email: 'analyst@openfinance.test',
    password: 'analyst123',
    role: 'analyst',
    avatarInitials: 'AA'
  },
  {
    id: 'usr_risk_001',
    name: 'Ricardo Risk',
    email: 'risk@openfinance.test',
    password: 'risk123',
    role: 'risk',
    avatarInitials: 'RR'
  }
];

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly sessionSignal = signal<AuthSession | null>(this.getStoredSession());

  readonly session = this.sessionSignal.asReadonly();

  login(credentials: LoginCredentials): boolean {
    const normalizedEmail = credentials.email.trim().toLowerCase();

    const foundUser = FAKE_USERS.find(
      (user) =>
        user.email === normalizedEmail &&
        user.password === credentials.password
    );

    if (!foundUser) {
      return false;
    }

    const { password: _password, ...user } = foundUser;

    const session: AuthSession = {
      user,
      token: `fake-token-${user.role}-${Date.now()}`
    };

    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    this.sessionSignal.set(session);

    return true;
  }

  logout(): void {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    this.sessionSignal.set(null);
  }

  isAuthenticated(): boolean {
    return !!this.sessionSignal();
  }

  getCurrentUser(): AuthUser | null {
    return this.sessionSignal()?.user ?? null;
  }

  private getStoredSession(): AuthSession | null {
    const rawSession = localStorage.getItem(AUTH_STORAGE_KEY);

    if (!rawSession) {
      return null;
    }

    try {
      return JSON.parse(rawSession) as AuthSession;
    } catch {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }
  }
}
