import { faker } from '@faker-js/faker';
import { Employee } from '../../app/features/auth/domain/models/employee.model';

export const createMockUser = (overrides = {}) => ({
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
