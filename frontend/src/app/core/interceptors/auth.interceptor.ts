import { 
    HttpInterceptorFn, 
    HttpHandlerFn, 
    HttpRequest, 
  } from "@angular/common/http";

import { StorageService } from "../../shared/data-access/storage.service";
import { inject } from "@angular/core";
import { catchError, switchMap, throwError } from "rxjs";
import { AuthService } from "../services/Auth.service";
import { Router } from "@angular/router";

export const authInterceptor: HttpInterceptorFn = (
  request: HttpRequest<any>,
  next: HttpHandlerFn) => {
    const storage = inject(StorageService);
    const refreshService = inject(AuthService);
    const router = inject(Router);
    
    const session = storage.getItem('session');
    let req = request;

    
    if (session && session.token) {
        req = request.clone({
            setHeaders: {
                Authorization: `Bearer ${session.token}`
            }
        });
    }
    if (req.url.includes('/auth/refresh')) {
      req = request.clone({
            setHeaders: {
                Authorization: `Bearer ${session.refreshToken}`
            }
        });
        return next(req);
    }

    // Pass the request to the next handler.
    return next(req).pipe(
      catchError(err => {
        // If a 401 Unauthorized error occurs, try to refresh the token.
        if (err.status === 401) {
          if (session && session.refreshToken) {
        return refreshService.refreshToken().pipe(
            switchMap((newSession: any) => {
              // Retry the original request with the new token.
              storage.setItem('session', newSession);
              const clonedRequest = request.clone({
                setHeaders: {
                  Authorization: `Bearer ${newSession.token}`
                }
              });
              return next(clonedRequest);
            }),
            catchError(refreshErr => {
              // If refresh fails, remove session and redirect to login.
              storage.removeItem('session');
              router.navigate(['/auth/log-in']);
              return throwError(() => refreshErr);
            })
          );
          }
        }
        // For other errors, just re-throw.
        return throwError(() => err);
      })
    );
  }