import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { publicGuard } from './core/guards/public.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full', // Redirección estricta desde la raíz
  },
  {
    path: 'login',
    // Lazy Loading a nivel de componente (Angular 14+)
    loadComponent: () =>
      import('./features/auth/presentacion/login/login.component').then((c) => c.LoginComponent),
    canActivate: [publicGuard], // Evita que un usuario autenticado vuelva al login
  },
  {
    path: 'menu-principal',
    // Lazy Loading a nivel de rutas hijas para los Bounded Contexts
    loadChildren: () =>
      import('./features/layout/presentation/layout.routes').then((m) => m.LAYOUT_ROUTES),
    canActivate: [authGuard], // Protege tu dominio interno
  },
  {
    path: '**',
    redirectTo: 'login', // Fallback seguro
  },
];
