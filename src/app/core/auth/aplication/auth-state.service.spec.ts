import { inject } from '@angular/core';
import { AuthStateService } from './auth-state.service';
import { StorageService } from '../data/storage.service';
import { Employee } from '../../../features/auth/domain/models/employee.model';

// ============================================================================
// 1. FACTORÍA LOCAL DE DATOS
// ============================================================================
const createMockEmployee = (overrides: Partial<Employee> = {}): Employee =>
  ({
    siglado: 'mblanco',
    nombres: 'Mileida',
    apellidos: 'Blanco',
    ...overrides,
  }) as unknown as Employee; // Cumplimiento de regla: Casteo Seguro de Entidades

// ============================================================================
// 2. AISLAMIENTO TOTAL (Interceptar Angular Core sin romper Signals)
// ============================================================================
jest.mock('@angular/core', () => {
  const actual = jest.requireActual('@angular/core');
  return {
    ...actual,
    inject: jest.fn(),
  };
});

describe('AuthStateService (Pruebas 100% Aisladas y Tipadas)', () => {
  // Cumplimiento de regla: Tipado Estricto en Mocks (jest.MockedFunction)
  let mockStorageService: {
    getItem: jest.MockedFunction<StorageService['getItem']>;
    setItem: jest.MockedFunction<StorageService['setItem']>;
    removeItem: jest.MockedFunction<StorageService['removeItem']>;
  };

  beforeEach(() => {
    // Arrange: Inicializamos las funciones mockeadas antes de cada test
    mockStorageService = {
      getItem: jest.fn(),
      setItem: jest.fn(),
      removeItem: jest.fn(),
    };

    // Arrange: Interceptamos 'inject' con tipado 'unknown'
    (inject as jest.Mock).mockImplementation((providerTarget: unknown) => {
      if (providerTarget === StorageService) return mockStorageService;
      throw new Error(`Dependencia no mockeada: ${providerTarget}`);
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // ============================================================================
  // 3. CASOS DE PRUEBA
  // ============================================================================

  describe('Inicialización (loadInitialState)', () => {
    it('debe iniciar con currentUser nulo y no autenticado si el Storage está vacío', () => {
      // Arrange: Simulamos que no hay nada guardado ANTES de crear el servicio
      mockStorageService.getItem.mockReturnValue(null);

      // Act: Al instanciar, el servicio llama a loadInitialState()
      const service = new AuthStateService();

      // Assert: Validamos los Signals observables
      expect(service.currentUser()).toBeNull();
      expect(service.isAuthenticated()).toBe(false);
      expect(mockStorageService.getItem).toHaveBeenCalledWith('auth_employee');
    });

    it('debe recuperar el empleado del Storage e iniciar como autenticado', () => {
      // Arrange
      const mockEmployee = createMockEmployee();
      mockStorageService.getItem.mockReturnValue(JSON.stringify(mockEmployee));

      // Act
      const service = new AuthStateService();

      // Assert
      expect(service.currentUser()).toEqual(mockEmployee);
      expect(service.isAuthenticated()).toBe(true);
    });
  });

  describe('Gestión de Sesión (setSession, clearSession, getToken)', () => {
    let service: AuthStateService;

    beforeEach(() => {
      // Para este bloque, asumimos que inicia sin sesión
      mockStorageService.getItem.mockReturnValue(null);
      service = new AuthStateService();
    });

    it('debe establecer la sesión guardando al empleado y el token en Storage y actualizando el Signal', () => {
      // Arrange
      const mockEmployee = createMockEmployee({ siglado: 'sirj39' });
      const mockToken = 'jwt-super-seguro';

      // Act
      service.setSession(mockEmployee, mockToken);

      // Assert: Cambios reactivos
      expect(service.currentUser()).toEqual(mockEmployee);
      expect(service.isAuthenticated()).toBe(true);

      // Assert: Persistencia
      expect(mockStorageService.setItem).toHaveBeenCalledWith(
        'auth_employee',
        JSON.stringify(mockEmployee),
      );
      expect(mockStorageService.setItem).toHaveBeenCalledWith('auth_token', mockToken);
    });

    it('debe establecer la sesión SIN guardar el token si no se proporciona', () => {
      // Arrange
      const mockEmployee = createMockEmployee();

      // Act
      service.setSession(mockEmployee); // Sin segundo parámetro

      // Assert
      expect(service.currentUser()).toEqual(mockEmployee);
      expect(mockStorageService.setItem).toHaveBeenCalledWith(
        'auth_employee',
        JSON.stringify(mockEmployee),
      );

      // Verificamos que NO se llamó con la llave 'auth_token'
      expect(mockStorageService.setItem).not.toHaveBeenCalledWith('auth_token', expect.any(String));
    });

    it('debe limpiar la sesión restaurando el Signal a nulo y borrando datos del Storage', () => {
      // Arrange: Forzamos una sesión activa primero
      const mockEmployee = createMockEmployee();
      service.setSession(mockEmployee, 'token');
      expect(service.isAuthenticated()).toBe(true);

      // Act
      service.clearSession();

      // Assert
      expect(service.currentUser()).toBeNull();
      expect(service.isAuthenticated()).toBe(false);
      expect(mockStorageService.removeItem).toHaveBeenCalledWith('auth_employee');
      expect(mockStorageService.removeItem).toHaveBeenCalledWith('auth_token');
    });

    it('debe retornar el token directamente desde el Storage', () => {
      // Arrange
      mockStorageService.getItem.mockReturnValue('token-recuperado-123');

      // Act
      const token = service.getToken();

      // Assert
      expect(token).toBe('token-recuperado-123');
      expect(mockStorageService.getItem).toHaveBeenCalledWith('auth_token');
    });
  });
});
