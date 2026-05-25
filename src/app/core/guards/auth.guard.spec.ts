import { inject, signal } from '@angular/core';
import { Router, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { AuthStateService } from '../auth/aplication/auth-state.service';
import { authGuard } from './auth.guard';

// ============================================================================
// AISLAMIENTO TOTAL (Interceptar Angular Core preservando Signals)
// ============================================================================
jest.mock('@angular/core', () => {
  // Extraemos la librería real para que signal() funcione en el entorno de pruebas
  const actual = jest.requireActual('@angular/core');
  return {
    ...actual,
    inject: jest.fn(),
  };
});

describe('AuthGuard (Pruebas 100% Aisladas y Tipadas con Reactividad Real)', () => {
  // 1. Usamos un Signal real (WritableSignal) para simular el 'computed'
  const mockIsAuthenticated = signal<boolean>(false);

  // Tipado estricto sin 'any' apuntando al tipo de nuestro Signal simulado
  let mockAuthState: {
    isAuthenticated: typeof mockIsAuthenticated;
  };

  let mockRouter: {
    createUrlTree: jest.MockedFunction<Router['createUrlTree']>;
  };

  // Parámetros obligatorios de CanActivateFn casteados de forma segura
  const mockRoute = {} as unknown as ActivatedRouteSnapshot;
  const mockState = {} as unknown as RouterStateSnapshot;

  beforeEach(() => {
    // Arrange: Reiniciamos el estado reactivo antes de cada prueba
    mockIsAuthenticated.set(false);

    // Arrange: Inicializamos el mock pasándole directamente el Signal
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

  it('debe redirigir al /login (retornar UrlTree) si el usuario NO está autenticado', () => {
    // Arrange: Mutamos el Signal para simular que NO hay sesión
    mockIsAuthenticated.set(false);

    // Casteo seguro para el retorno de UrlTree
    const mockUrlTree = { fragment: 'dummy-tree' } as unknown as UrlTree;
    mockRouter.createUrlTree.mockReturnValue(mockUrlTree);

    // Act
    const result = authGuard(mockRoute, mockState);

    // Assert: Verificamos el side-effect (la redirección) y el retorno
    expect(mockRouter.createUrlTree).toHaveBeenCalledWith(['/login']);
    expect(result).toBe(mockUrlTree);
  });

  it('debe permitir el acceso a la ruta (retornar true) si el usuario SÍ está autenticado', () => {
    // Arrange: Mutamos el Signal para simular que SÍ hay sesión activa
    mockIsAuthenticated.set(true);

    // Act
    const result = authGuard(mockRoute, mockState);

    // Assert: Verificamos que dejó pasar la solicitud sin redirigir
    expect(mockRouter.createUrlTree).not.toHaveBeenCalled();
    expect(result).toBe(true);
  });
});
