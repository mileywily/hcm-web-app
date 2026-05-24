import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthStateService } from './auth-state.service';
import { Employee } from '../../../features/auth/domain/models/employee.model';
import { UserRolesService } from '../../../features/auth/data/services/user-roles.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly authState = inject(AuthStateService);
  private readonly userRolesService = inject(UserRolesService);
  private readonly router = inject(Router);

  login(employee: Employee): void {
    // 1. Generamos el token mock (idealmente esto vendría de un HttpApiService)
    const mockToken = this.generateMockJwt(employee);

    // 2. Guardamos la sesión delegando al gestor de estado
    this.authState.setSession(employee, mockToken);

    // 3. Efectos secundarios (Roles y Navegación)
    this.router.navigate(['/dashboard']);
  }

  logout(): void {
    this.authState.clearSession();
    this.userRolesService.clearRolesAndProfiles();
    this.router.navigate(['/login']);
  }

  private generateMockJwt(employee: Employee): string {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(
      JSON.stringify({ sub: employee.siglado, exp: Math.floor(Date.now() / 1000) + 3600 }),
    );
    return `${header}.${payload}.mock_signature`;
  }
}
