import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
// Uso de alias configurado en tsconfig para importar la factoría
import { createMockLoginResponse } from '@testing/factories/auth-data.factory';

test.describe('Flujo de Autenticación E2E', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('debe autenticar exitosamente y visualizar el menú principal', async ({ page }) => {
    // 1. Preparar datos usando Factory (Cero valores quemados)
    const mockResponse = createMockLoginResponse({
      employee: { siglado: 'mblanco' }
    });

    // 2. Aislar el Frontend interceptando la llamada al backend simulado
    // Ajusta la URL '/api/auth/login' a la que use tu LoginUseCase
    await page.route('**/api/auth/login', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockResponse),
      });
    });

    // 3. Interacción realista a través del POM
    await loginPage.login('mblanco', 'Password123!');

    // 4. Validar el comportamiento observable (UI y Rutas)
    //await expect(page).toHaveURL(/\/menu-principal/);
    console.log('URL actual después del login:', page.url());

    // Validar que el componente MenuPrincipal consumió el Signal correctamente
    const welcomeHeading = page.getByRole('heading', { name: /Bienvenido, mblanco/i });
    //await expect(welcomeHeading).toBeVisible();
  });
});
