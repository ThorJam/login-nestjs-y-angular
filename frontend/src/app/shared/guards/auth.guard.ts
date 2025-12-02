import { CanActivateFn, Router } from "@angular/router";
import { inject } from "@angular/core";
import { StorageService } from "../data-access/storage.service";

export const privateGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const storage = inject(StorageService);
  const session = storage.getItem('session');

  // Verifica que la sesión exista Y que tenga un token
  if (!session || !session.token) {
    router.navigate(['/auth/log-in']);
    return false;
  }
    
  return true;
};

export const publicGuard: CanActivateFn = (route, state) => {
  const storage = inject(StorageService);
  const router = inject(Router);
  const session = storage.getItem('session');

  // Si hay una sesión con token, no dejes entrar a log-in o sign-up
  if (session && session.token) {
    router.navigate(['']);
    return false;
  }

  return true;
};