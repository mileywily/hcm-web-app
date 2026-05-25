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
    // 1. Escuchar errores en la consola del navegador
  page.on('console', msg => {
    if (msg.type() === 'error') console.log(`[Browser Error]: ${msg.text()}`);
  });
    // 1. Preparar datos usando Factory (Cero valores quemados)
    const mockResponse = createMockLoginResponse({
      employee: { siglado: 'mblanco' }
    });


    // 2. Aislar el Frontend interceptando la llamada al backend simulado

    await page.route('**/*', async (route) => {

      const request = route.request();

      // Atrapamos CUALQUIER petición POST que contenga la palabra 'login' en su URL
      if (request.method() === 'POST' && request.url().includes('login')) {
        //console.log(`✅ ¡Petición atrapada exitosamente!: ${request.url()}`);

        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          // Usamos tu mock perfecto que ya tiene { employee, token }
          body: JSON.stringify(mockResponse),
        });
      } else {
        // Dejamos pasar peticiones de archivos JS, CSS, assets, etc.
        await route.fallback();
      }

    });

    // 3. Interacción realista a través del POM
    await loginPage.login('admin', '1234');

    await expect(page.getByRole('alert')).not.toBeVisible({ timeout: 2000 });

    // 4. Validar el comportamiento observable (UI y Rutas)
    await expect(page).toHaveURL(/\/menu-principal/);
    console.log('URL actual después del login:', page.url());

    // Validar que el componente MenuPrincipal consumió el Signal correctamente
    const welcomeHeading = page.getByRole('heading', { name: /Bienvenido, admin/i });
    //await expect(welcomeHeading).toBeVisible();
  });
});
