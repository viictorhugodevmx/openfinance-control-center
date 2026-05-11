import { HttpInterceptorFn } from '@angular/common/http';

const AUTH_STORAGE_KEY = 'openfinance_auth_session';

export const authTokenInterceptor: HttpInterceptorFn = (req, next) => {
  const rawSession = localStorage.getItem(AUTH_STORAGE_KEY);

  if (!rawSession) {
    return next(req);
  }

  try {
    const session = JSON.parse(rawSession) as { token?: string };

    if (!session.token) {
      return next(req);
    }

    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${session.token}`
      }
    });

    return next(authReq);
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return next(req);
  }
};
