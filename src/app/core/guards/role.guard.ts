import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../auth/auth.service';
import { UserRole } from '../models/auth.models';

export const roleGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const allowedRoles = route.data?.['roles'] as UserRole[] | undefined;
  const currentUser = authService.getCurrentUser();

  if (!allowedRoles?.length) {
    return true;
  }

  if (currentUser && allowedRoles.includes(currentUser.role)) {
    return true;
  }

  return router.createUrlTree(['/dashboard']);
};
