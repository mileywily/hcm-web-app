/* import { Page, Locator } from '@playwright/test';
import { createMockLoginResponse, createMockEmployee } from '@testing/factories/auth-data.factory';
import { Employee } from '../../src/app/features/auth/domain/models/employee.model';
//import { Employee } from '../app/features/auth/domain/models/employee.model';
export class MenuPrincipalPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly btnCitas: Locator;
  readonly btnTriaje: Locator;
  readonly btnElectivas: Locator;

  constructor(page: Page) {
    this.page = page;

    // Uso estricto de selectores basados en Roles ARIA
    this.heading = page.getByRole('heading', { name: /Sistema Integral de Salud SIDOR/i });
    this.btnCitas = page.getByRole('button', { name: /Citas/i });
    this.btnTriaje = page.getByRole('button', { name: /Triaje/i });
    this.btnElectivas = page.getByRole('button', { name: /Electivas/i });
  }

  async goto() {
    await this.page.goto('/menu-principal');
  }

  // Ahora el método inyecta datos dinámicos provenientes de la factoría
async injectAuthSession(employeeOverrides: Partial< Employee> = {}, customToken?: string) {
    const mockResponse = createMockLoginResponse({
      employee: employeeOverrides,
      token: customToken // Permitimos inyectar un token específico (ej. expirado)
    });

    await this.page.addInitScript(({ session, jwt }) => {
      localStorage.setItem('auth_employee', JSON.stringify(session));
      localStorage.setItem('auth_token', jwt);
    }, { session: mockResponse.employee, jwt: mockResponse.token });
  }
  }
 */

  import { Page, Locator } from '@playwright/test';
import { createMockLoginResponse } from '@testing/factories/auth-data.factory';
import { Employee } from '../../src/app/features/auth/domain/models/employee.model';

export class MenuPrincipalPage {
  readonly page: Page;
  readonly navBarDummy: Locator;
  readonly footerText: Locator;
  readonly headingMenu: Locator;
  readonly btnCitas: Locator;
  readonly btnTriaje: Locator;
  readonly btnElectivas: Locator;

  constructor(page: Page) {
    this.page = page;

    // A11y: Búsqueda basada en la semántica del DOM que lee el usuario
    this.navBarDummy = page.getByText('Navbar Dummy', { exact: true });
    // Usamos contentinfo que es el rol estándar para <footer>
    this.footerText = page.getByRole('contentinfo');
    this.headingMenu = page.getByRole('heading', { name: /Menu Opciones/i });

    this.btnCitas = page.getByRole('button', { name: /Citas/i });
    this.btnTriaje = page.getByRole('button', { name: /Triaje/i });
    this.btnElectivas = page.getByRole('button', { name: /Electivas/i });
  }

  async goto() {
    await this.page.goto('/menu-principal');
  }

  // Factory Pattern: Inyección de estado hermético
  async injectAuthSession(employeeOverrides: Partial<Employee> = {}) {
    const mockResponse = createMockLoginResponse({ employee: employeeOverrides });

    await this.page.addInitScript(({ session, jwt }) => {
      localStorage.setItem('auth_employee', JSON.stringify(session));
      localStorage.setItem('auth_token', jwt);
    }, { session: mockResponse.employee, jwt: mockResponse.token });
  }

  // Interacción orgánica delegada al POM
  async seleccionarCitas() {
    await this.btnCitas.focus(); // Simula el recorrido del usuario
    await this.btnCitas.click();
  }
}
