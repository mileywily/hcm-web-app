import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { AuthStateService } from '../auth/auth-state.service';

export const authGuard: CanActivateFn = (): boolean | UrlTree => {
  const authState = inject(AuthStateService);
  const router = inject(Router);

  // Verificamos el estado de manera síncrona (asumiendo el uso de Signals en AuthStateService)
  if (authState.isAuthenticated()) {
    return true; // Permite el acceso a la ruta
  }

  // Intercepta y expulsa al usuario no autenticado hacia el login
  return router.createUrlTree(['/login']);
};
