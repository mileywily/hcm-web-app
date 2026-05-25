import { inject, signal } from '@angular/core';
import { Router, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { AuthStateService } from '../auth/aplication/auth-state.service';
import { publicGuard } from './public.guard';

// ============================================================================
// AISLAMIENTO TOTAL (Interceptar Angular Core preservando Signals)
// ============================================================================
jest.mock('@angular/core', () => {
  const actual = jest.requireActual('@angular/core');
  return {
    ...actual,
    inject: jest.fn(),
  };
});

describe('PublicGuard (Pruebas 100% Aisladas con Reactividad Real)', () => {
  // Mock reactivo: Signal real para simular isAuthenticated()
  const mockIsAuthenticated = signal<boolean>(false);

  let mockAuthState: {
    isAuthenticated: typeof mockIsAuthenticated;
  };

  let mockRouter: {
    createUrlTree: jest.MockedFunction<Router['createUrlTree']>;
  };

  // Parámetros obligatorios de CanActivateFn
  const mockRoute = {} as unknown as ActivatedRouteSnapshot;
  const mockState = {} as unknown as RouterStateSnapshot;

  beforeEach(() => {
    // Arrange: Reiniciamos estado
    mockIsAuthenticated.set(false);

    mockAuthState = {
      isAuthenticated: mockIsAuthenticated,
    };

    mockRouter = {
      createUrlTree: jest.fn(),
    };

    // Arrange: Interceptamos 'inject' con tipado 'unknown'
    (inject as jest.Mock).mockImplementation((providerTarget: unknown) => {
      if (providerTarget === AuthStateService) return mockAuthState;
      if (providerTarget === Router) return mockRouter;
      throw new Error(`Dependencia no mockeada: ${String(providerTarget)}`);
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // ============================================================================
  // CASOS DE PRUEBA
  // ============================================================================

  it('debe permitir el acceso (retornar true) si el usuario NO está autenticado', () => {
    // Arrange
    mockIsAuthenticated.set(false);

    // Act
    const result = publicGuard(mockRoute, mockState);

    // Assert
    expect(result).toBe(true);
    expect(mockRouter.createUrlTree).not.toHaveBeenCalled();
  });

  it('debe redirigir a /menu-principal si el usuario YA está autenticado', () => {
    // Arrange
    mockIsAuthenticated.set(true);
    const mockUrlTree = { fragment: 'menu-tree' } as unknown as UrlTree;
    mockRouter.createUrlTree.mockReturnValue(mockUrlTree);

    // Act
    const result = publicGuard(mockRoute, mockState);

    // Assert
    expect(mockRouter.createUrlTree).toHaveBeenCalledWith(['/menu-principal']);
    expect(result).toBe(mockUrlTree);
  });
});
