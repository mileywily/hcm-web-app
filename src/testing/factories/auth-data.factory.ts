import { faker } from '@faker-js/faker';
import { Employee } from '../../app/features/auth/domain/models/employee.model';

// 1. Definimos la interfaz explícita para las credenciales si no existe en el dominio
export interface UserCredentials {
  username: string;
  password?: string;
  ci: string;
}

/* export const createMockUser = (overrides = {}) => ({
  username: faker.internet.userName(),
  password: faker.internet.password({ length: 12 }),
  ci: faker.string.numeric(8),
  ...overrides,
});
 */
export const createMockUser = (overrides: Partial<UserCredentials> = {}): UserCredentials => ({
  username: faker.internet.userName(),
  password: faker.internet.password({ length: 12 }),
  ci: faker.string.numeric(8),
  ...overrides,
});

export interface LoginResponseMock {
  employee: Employee;
  token: string;
}

export const createMockEmployee = (overrides: Partial<Employee> = {}): Employee =>
  ({
    id: 'EMP-001',
    siglado: 'mblanco',
    ci: '12345678',
    email: 'usuario@sidor.com',
    // Si tu modelo Employee tiene más propiedades obligatorias, agrégalas aquí con valores por defecto
    ...overrides,
  }) as Employee;

export const createMockLoginResponse = (
  overrides: { employee?: Partial<Employee>; token?: string } = {},
): LoginResponseMock => ({
  employee: createMockEmployee(overrides.employee),
  token: overrides.token ?? 'mock_jwt_token_playwright_123',
});

export const createExpiredMockToken = (): string => {
  // Fecha: 01 Enero 2000
  const headerObj = { alg: 'HS256', typ: 'JWT' };
  const payloadObj = { sub: '12345678', exp: 946684800 };

  // Codificación Base64Url requerida por el estándar JWT
  const header = Buffer.from(JSON.stringify(headerObj)).toString('base64');
  const payload = Buffer.from(JSON.stringify(payloadObj)).toString('base64');
  const signature = 'mock_invalid_signature_e2e';

  return `${header}.${payload}.${signature}`;
};
