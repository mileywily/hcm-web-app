import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { AuthStateService } from './auth-state.service';
import { UserRolesService } from '../../../features/auth/data/services/user-roles.service';
import { Employee } from '../../../features/auth/domain/models/employee.model';

// ============================================================================
// 1. FACTORÍA LOCAL DE DATOS (Casteo Seguro de Entidades)
// ============================================================================
const createMockEmployee = (overrides: Partial<Employee> = {}): Employee =>
  ({
    siglado: 'mblanco',
    nombres: 'Mileida',
    apellidos: 'Blanco',
    ...overrides,
  }) as unknown as Employee;

// ============================================================================
// 2. AISLAMIENTO TOTAL (Interceptar Angular Core sin TestBed)
// ============================================================================
jest.mock('@angular/core', () => ({
  ...jest.requireActual('@angular/core'),
  inject: jest.fn(),
}));

describe('AuthService (Pruebas 100% Aisladas y Tipadas)', () => {
  let service: AuthService;

  // Cumplimiento de regla: Tipado Estricto de Funciones Espía (Cero 'any')
  let mockAuthState: {
    setSession: jest.MockedFunction<AuthStateService['setSession']>;
    clearSession: jest.MockedFunction<AuthStateService['clearSession']>;
  };

  let mockUserRolesService: {
    clearRolesAndProfiles: jest.MockedFunction<UserRolesService['clearRolesAndProfiles']>;
  };

  let mockRouter: {
    navigate: jest.MockedFunction<Router['navigate']>;
  };

  beforeEach(() => {
    // Arrange: Inicializamos los espías
    mockAuthState = {
      setSession: jest.fn(),
      clearSession: jest.fn(),
    };

    mockUserRolesService = {
      clearRolesAndProfiles: jest.fn(),
    };

    mockRouter = {
      navigate: jest.fn(),
    };

    // Arrange: Interceptamos 'inject' con tipado 'unknown'
    (inject as jest.Mock).mockImplementation((providerTarget: unknown) => {
      if (providerTarget === AuthStateService) return mockAuthState;
      if (providerTarget === UserRolesService) return mockUserRolesService;
      if (providerTarget === Router) return mockRouter;
      throw new Error(`Dependencia no mockeada: ${providerTarget}`);
    });

    service = new AuthService();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // ============================================================================
  // 3. CASOS DE PRUEBA
  // ============================================================================

  describe('login()', () => {
    it('debe generar el token simulado, guardar la sesión y navegar al dashboard', () => {
      // Arrange
      const mockEmployee = createMockEmployee();

      // Act
      service.login(mockEmployee);

      // Assert 1: Efecto Secundario Interno (Generación de JWT y guardado en estado)
      // Usamos un expect.stringContaining para validar el resultado del método privado 'generateMockJwt'
      expect(mockAuthState.setSession).toHaveBeenCalledWith(
        mockEmployee,
        expect.stringContaining('.mock_signature'),
      );

      // Assert 2: Efecto Secundario de Navegación
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard']);
    });
  });

  describe('logout()', () => {
    it('debe limpiar el estado global, borrar los roles y navegar de vuelta al login', () => {
      // Act
      service.logout();

      // Assert: Limpieza de capas de estado y datos
      expect(mockAuthState.clearSession).toHaveBeenCalled();
      expect(mockUserRolesService.clearRolesAndProfiles).toHaveBeenCalled();

      // Assert: Redirección
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/login']);
    });
  });
});
