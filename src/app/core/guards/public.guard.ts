import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
//import { AuthStateService } from '../auth/auth-state.service';
import { AuthStateService } from '../auth/aplication/auth-state.service';
// Si el usuario ya tiene token, lo pateamos directo al menú principal
export const publicGuard: CanActivateFn = () => {
  const authState = inject(AuthStateService);
  const router = inject(Router);

  // Asumiendo que tu state expone un signal derivado o método
  if (authState.isAuthenticated()) {
    return router.createUrlTree(['/menu-principal']);
  }

  return true;
};
