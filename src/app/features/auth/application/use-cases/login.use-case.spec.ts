import { inject } from '@angular/core';
import { of, throwError } from 'rxjs';
import { LoginUseCase } from './login.use-case';
import { LdapAuthMockService } from '../../data/services/ldap-auth-mock.service';
import { EmployeeApiMockService } from '../../data/services/employee-api-mock.service';
import { UserRolesService } from '../../data/services/user-roles.service';
import { Credentials } from '../../domain/models/credentials.model';
import { Employee } from '../../domain/models/employee.model';
import { Role } from '../../domain/models/role.model';
import { Profile } from '../../domain/models/profile.model';

// ============================================================================
// 1. FACTORÍAS LOCALES (Test Data Factories) - Sin valores quemados en los test
// ============================================================================
const createMockCredentials = (overrides: Partial<Credentials> = {}): Credentials => ({
  username: 'mblanco',
  password: 'Password123!',
  ...overrides,
});

const createMockEmployee = (overrides: Partial<Employee> = {}): Employee =>
  ({
    siglado: 'mblanco',
    nombres: 'Mileida',
    apellidos: 'Blanco',
    ...overrides,
  }) as unknown as Employee;

// ============================================================================
// 2. AISLAMIENTO TOTAL (Interceptar Angular Core)
// ============================================================================
jest.mock('@angular/core', () => ({
  ...jest.requireActual('@angular/core'),
  inject: jest.fn(),
}));

describe('LoginUseCase (Pruebas 100% Aisladas y Tipadas)', () => {
  let useCase: LoginUseCase;

  // Mocks con Tipado Estricto de Funciones (Cero 'any')
  let mockAuthRepo: {
    authenticateLdap: jest.MockedFunction<LdapAuthMockService['authenticateLdap']>;
  };

  let mockEmployeeRepo: {
    getUserIdBySir: jest.MockedFunction<EmployeeApiMockService['getUserIdBySir']>;
    getRolesByUserId: jest.MockedFunction<EmployeeApiMockService['getRolesByUserId']>;
    getProfilesByUserId: jest.MockedFunction<EmployeeApiMockService['getProfilesByUserId']>;
    getEmployeeBySir: jest.MockedFunction<EmployeeApiMockService['getEmployeeBySir']>;
    getEmployeeData: jest.MockedFunction<EmployeeApiMockService['getEmployeeData']>;
  };

  let mockUserRolesService: {
    saveRoles: jest.MockedFunction<UserRolesService['saveRoles']>;
    saveProfiles: jest.MockedFunction<UserRolesService['saveProfiles']>;
  };

  beforeEach(() => {
    // Arrange: Inicialización estricta de las funciones mockeadas
    mockAuthRepo = {
      authenticateLdap: jest.fn(),
    };

    mockEmployeeRepo = {
      getUserIdBySir: jest.fn(),
      getRolesByUserId: jest.fn(),
      getProfilesByUserId: jest.fn(),
      getEmployeeBySir: jest.fn(),
      getEmployeeData: jest.fn(),
    };

    mockUserRolesService = {
      saveRoles: jest.fn(),
      saveProfiles: jest.fn(),
    };

    // Arrange: Inyectamos dependencias interceptando 'inject' sin usar 'any'
    (inject as jest.Mock).mockImplementation((providerTarget: unknown) => {
      if (providerTarget === LdapAuthMockService) return mockAuthRepo;
      if (providerTarget === EmployeeApiMockService) return mockEmployeeRepo;
      if (providerTarget === UserRolesService) return mockUserRolesService;
      throw new Error(`Dependencia no mockeada`);
    });

    // Instanciamos el Caso de Uso puro
    useCase = new LoginUseCase();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  // ============================================================================
  // 3. CASOS DE PRUEBA (Validando cada flujo y Early Return)
  // ============================================================================

  it('debe lanzar error si authenticateLdap devuelve result: false', () => {
    const creds = createMockCredentials();

    // Tipado estricto sin 'any'
    mockAuthRepo.authenticateLdap.mockReturnValue(
      of({ result: false, message: 'Credenciales inválidas' }),
    );

    let capturedError: Error | undefined;

    useCase.execute(creds).subscribe({
      error: (err) => (capturedError = err),
    });

    expect(capturedError).toBeDefined();
    expect(capturedError?.message).toBe('Credenciales inválidas');
    expect(mockEmployeeRepo.getUserIdBySir).not.toHaveBeenCalled();
  });

  it('debe lanzar error si getUserIdBySir no devuelve idUsuario', () => {
    const creds = createMockCredentials();

    mockAuthRepo.authenticateLdap.mockReturnValue(
      of({ result: true, message: 'OK', token: 'token-123' }),
    );

    // Tipado estricto: asumiendo que retorna algo con { idUsuario?: number | null }
    mockEmployeeRepo.getUserIdBySir.mockReturnValue(
      of({ idUsuario: null } as unknown as { idUsuario: number }),
    );

    let capturedError: Error | undefined;

    useCase.execute(creds).subscribe({
      error: (err) => (capturedError = err),
    });

    expect(capturedError).toBeDefined();
    expect(capturedError?.message).toBe('No tiene acceso al sistema');
    expect(mockEmployeeRepo.getRolesByUserId).not.toHaveBeenCalled();
  });

  it('debe lanzar error si getEmployeeBySir no encuentra al empleado (arreglo vacío)', () => {
    const creds = createMockCredentials();

    mockAuthRepo.authenticateLdap.mockReturnValue(
      of({ result: true, message: 'OK', token: 'token' }),
    );
    mockEmployeeRepo.getUserIdBySir.mockReturnValue(of({ idUsuario: 123 }));
    mockEmployeeRepo.getRolesByUserId.mockReturnValue(of([]));
    mockEmployeeRepo.getProfilesByUserId.mockReturnValue(of([]));

    // Simulamos respuesta vacía al buscar al empleado
    mockEmployeeRepo.getEmployeeBySir.mockReturnValue(of([]));

    let capturedError: Error | undefined;

    useCase.execute(creds).subscribe({
      error: (err) => (capturedError = err),
    });

    expect(capturedError).toBeDefined();
    expect(capturedError?.message).toBe('Empleado no encontrado');
  });

  it('debe lanzar error si getEmployeeData devuelve datos incompletos (arreglo vacío)', () => {
    const creds = createMockCredentials();
    const basicEmployee = createMockEmployee();

    mockAuthRepo.authenticateLdap.mockReturnValue(
      of({ result: true, message: 'OK', token: 'token' }),
    );
    mockEmployeeRepo.getUserIdBySir.mockReturnValue(of({ idUsuario: 123 }));
    mockEmployeeRepo.getRolesByUserId.mockReturnValue(of([]));
    mockEmployeeRepo.getProfilesByUserId.mockReturnValue(of([]));
    mockEmployeeRepo.getEmployeeBySir.mockReturnValue(of([basicEmployee]));

    // Falla la obtención de datos completos
    mockEmployeeRepo.getEmployeeData.mockReturnValue(of([]));

    let capturedError: Error | undefined;

    useCase.execute(creds).subscribe({
      error: (err) => (capturedError = err),
    });

    expect(capturedError).toBeDefined();
    expect(capturedError?.message).toBe('Datos de empleado incompletos');
  });

  it('debe completar el Happy Path, guardar roles y devolver el empleado con el token', () => {
    const creds = createMockCredentials();
    const mockRoles = ['ADMIN', 'USER'] as unknown as Role[];
    const mockProfiles = ['PROFILE_A'] as unknown as Profile[];
    const basicEmployee = createMockEmployee();
    const fullEmployee = createMockEmployee({ siglado: 'mblanco', ci: '15033902' });

    // Arrange: Todo sale perfecto
    mockAuthRepo.authenticateLdap.mockReturnValue(
      of({ result: true, message: 'OK', token: 'jwt-123' }),
    );
    mockEmployeeRepo.getUserIdBySir.mockReturnValue(of({ idUsuario: 123 }));
    mockEmployeeRepo.getRolesByUserId.mockReturnValue(of(mockRoles));
    mockEmployeeRepo.getProfilesByUserId.mockReturnValue(of(mockProfiles));
    mockEmployeeRepo.getEmployeeBySir.mockReturnValue(of([basicEmployee]));
    mockEmployeeRepo.getEmployeeData.mockReturnValue(of([fullEmployee]));

    let capturedResult: { employee: Employee; token?: string } | undefined;

    // Act
    useCase.execute(creds).subscribe({
      next: (res) => (capturedResult = res),
    });

    // Assert: Verificamos el resultado devuelto
    expect(capturedResult).toBeDefined();
    expect(capturedResult?.employee).toEqual(fullEmployee);
    expect(capturedResult?.token).toBe('jwt-123');

    // Assert: Verificamos los side-effects
    expect(mockUserRolesService.saveRoles).toHaveBeenCalledWith(mockRoles);
    expect(mockUserRolesService.saveProfiles).toHaveBeenCalledWith(mockProfiles);
  });

  it('debe propagar los errores de infraestructura atrapados por catchError', () => {
    const creds = createMockCredentials();
    const networkError = new Error('Error de conexión con LDAP');

    // Simulamos una falla catastrófica de red
    mockAuthRepo.authenticateLdap.mockReturnValue(throwError(() => networkError));

    let capturedError: Error | undefined;

    useCase.execute(creds).subscribe({
      error: (err) => (capturedError = err),
    });

    expect(capturedError).toBeDefined();
    expect(capturedError).toEqual(networkError);
  });
});
