import { inject, signal } from '@angular/core';
import { LayoutFacadeService } from './layout-facade.service';
import { AuthStateService } from '../../../core/auth/aplication/auth-state.service';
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
// 2. AISLAMIENTO TOTAL (Interceptar Angular Core preservando Signals)
// ============================================================================
jest.mock('@angular/core', () => {
  const actual = jest.requireActual('@angular/core');
  return {
    ...actual,
    inject: jest.fn(),
  };
});

describe('LayoutFacadeService (Pruebas 100% Aisladas y Tipadas)', () => {
  let service: LayoutFacadeService;

  // Espía tipado para evitar ruido en la terminal de pruebas
  let consoleSpy: jest.SpyInstance<void, [message?: unknown, ...optionalParams: unknown[]]>;

  // Mock reactivo: Usamos un WritableSignal real para simular el comportamiento de AuthStateService
  const mockCurrentUser = signal<Employee | null>(null);

  let mockAuthState: {
    currentUser: typeof mockCurrentUser;
  };

  beforeEach(() => {
    // Arrange: Reiniciamos el estado reactivo antes de cada test
    mockCurrentUser.set(null);

    mockAuthState = {
      currentUser: mockCurrentUser,
    };

    // Arrange: Interceptamos 'inject' con tipado 'unknown'
    (inject as jest.Mock).mockImplementation((providerTarget: unknown) => {
      if (providerTarget === AuthStateService) return mockAuthState;
      throw new Error(`Dependencia no mockeada: ${providerTarget}`);
    });

    // Arrange: Interceptamos el log cumpliendo la regla de Mocks de Funciones Void
    consoleSpy = jest.spyOn(console, 'log').mockReturnValue(undefined);

    // Instanciación pura
    service = new LayoutFacadeService();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // ============================================================================
  // 3. CASOS DE PRUEBA
  // ============================================================================

  describe('Estado inicial y Selección de Menú (setMenuSelection)', () => {
    it('debe iniciar con la selección de menú en nulo (currentSelection)', () => {
      expect(service.currentSelection()).toBeNull();
    });

    it('debe actualizar el Signal currentSelection y emitir un log al llamar a setMenuSelection', () => {
      // Arrange
      const menuAction = 'citas';

      // Act
      service.setMenuSelection(menuAction);

      // Assert 1: Verificamos la mutación reactiva expuesta como asReadonly()
      expect(service.currentSelection()).toBe(menuAction);

      // Assert 2: Verificamos el side-effect interno de consola
      expect(consoleSpy).toHaveBeenCalledWith(
        'Menu seleccionado guardado en estado global:',
        menuAction,
      );
    });
  });

  describe('Permisos Reactivos (permissions computed signal)', () => {
    it('debe denegar todos los accesos si no hay usuario autenticado (currentUser es null)', () => {
      // Arrange: mockCurrentUser ya es null gracias al beforeEach

      // Act
      const permissions = service.permissions();

      // Assert: Evaluamos unas propiedades explícitas
      expect(permissions.hasSissAdmin).toBe(false);
      expect(permissions.hasCitasAdmin).toBe(false);
      expect(permissions.hasTriajeAdmin).toBe(false);

      // Assert robusto: Verificamos que absolutamente todas las llaves del objeto sean false
      const allFalse = Object.values(permissions).every((value) => value === false);
      expect(allFalse).toBe(true);
    });

    it('debe recalcular dinámicamente y otorgar los accesos si un usuario inicia sesión', () => {
      // Arrange: Simulamos que el usuario hace login mutando el Signal inyectado
      const mockEmployee = createMockEmployee();
      mockCurrentUser.set(mockEmployee);

      // Act
      const permissions = service.permissions();

      // Assert: Evaluamos propiedades explícitas
      expect(permissions.hasSissAdmin).toBe(true);
      expect(permissions.hasCitasAdmin).toBe(true);
      expect(permissions.hasTriajeAdmin).toBe(true);

      // Assert robusto: Verificamos que absolutamente todas las llaves del objeto sean true
      const allTrue = Object.values(permissions).every((value) => value === true);
      expect(allTrue).toBe(true);
    });
  });
});
