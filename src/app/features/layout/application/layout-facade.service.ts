import { Injectable, computed, inject, signal } from '@angular/core';
import { AuthStateService } from '../../../core/auth/aplication/auth-state.service';

import { UserPermissions } from '../domain/models/user-permissions.model';

@Injectable({ providedIn: 'root' })
export class LayoutFacadeService {
  private readonly authState = inject(AuthStateService);

  private readonly selectedMenuAction = signal<string | null>(null);
  readonly currentSelection = this.selectedMenuAction.asReadonly();

  readonly permissions = computed<UserPermissions>(() => {
    const user = this.authState.currentUser();

    // MOCK: En un escenario real, esto validaría los perfiles exactos guardados en el UserRolesService
    // Por ahora, asumimos que si hay usuario logueado, tiene permisos para el demo.
    const hasAccess = !!user;

    return {
      hasSissAdmin: hasAccess,
      hasTaquillaAnalyst: hasAccess,
      hasCitasAdmin: hasAccess,
      hasCitasAnalyst: hasAccess,
      hasTriajeAdmin: hasAccess,
      hasEstudiosAnalyst: hasAccess,
      hasImagenAnalyst: hasAccess,
      hasLabAnalyst: hasAccess,
      hasElectivasAdmin: hasAccess,
      hasQuirurgicoAnalyst: hasAccess,
      hasOncologicoAnalyst: hasAccess,
    };
  });

  setMenuSelection(menu: string): void {
    this.selectedMenuAction.set(menu);
    console.log('Menu seleccionado guardado en estado global:', menu);
  }
}
