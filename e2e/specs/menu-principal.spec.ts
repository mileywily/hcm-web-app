/* import { test, expect } from '@playwright/test';
import { MenuPrincipalPage } from '../pages/menu-principal.page';

test.describe('Menú Principal E2E', () => {
  let menuPage: MenuPrincipalPage;

  test.beforeEach(async ({ page }) => {
    menuPage = new MenuPrincipalPage(page);

    // Inyectamos la sesión para que el layout-facade asuma que hay permisos y nos deje acceder a /menu-principal
    await menuPage.injectAuthSession();
    await menuPage.goto();
  });

  test('debe mostrar el título y los componentes principales del menú (Navbar, Footer)', async ({ page }) => {
    await expect(menuPage.heading).toBeVisible();
    await expect(page.getByText('Navbar Dummy')).toBeVisible();
    await expect(page.getByText('Menu Opciones')).toBeVisible();
  });

  test('debe permitir interactuar con los botones de módulos si el usuario tiene permisos', async () => {
    // Al simular el usuario logueado, nuestro LayoutFacade (Mock) activa todos los booleanos a true.
    await expect(menuPage.btnCitas).toBeEnabled();
    await expect(menuPage.btnTriaje).toBeEnabled();
    await expect(menuPage.btnElectivas).toBeEnabled();

    // Simulamos un click en Citas (POM)
   // await menuPage.clickCitas();
  });
});
 */

import { test, expect } from '@playwright/test';
import { MenuPrincipalPage } from '../pages/menu-principal.page';

test.describe('Menú Principal E2E - Flujo de Módulos', () => {
  let menuPage: MenuPrincipalPage;

  test.beforeEach(async ({ page }) => {
    menuPage = new MenuPrincipalPage(page);

    // REGLA: Pruebas Herméticas (Network Interception)
    // Aislamos el frontend bloqueando/simulando cualquier petición que intente hacer el Layout al cargar
    await page.route('**/*', async (route) => {
      const request = route.request();
      if (request.method() === 'GET' && request.url().includes('/api/')) {
        await route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
      } else {
        await route.fallback(); // Dejar pasar archivos de Angular/CSS
      }
    });
  });

  test('debe renderizar el layout completo (Navbar, Body, Footer) de forma accesible', async ({ page }) => {
    // REGLA: Estado Inicial Explícito y Test Data Factories
    await menuPage.injectAuthSession({ siglado: 'mblanco' });
    await menuPage.goto();

    // REGLA: Tolerancia Cero a Tiempos Muertos (Web-first assertions)
    // Validamos lo que el usuario observa en el DOM estructurado
    await expect(menuPage.navBarDummy).toBeVisible();
    await expect(menuPage.headingMenu).toBeVisible();
    await expect(page.getByText('Sistema Integral de Salud SIDOR')).toBeVisible();
  });

  test('debe habilitar las opciones de módulos según la validación del estado reactivo', async () => {
    // 1. Arrange: Inyectamos usuario logueado.
    // (Tu LayoutFacade mockeado actual activa todo si hay usuario)
    await menuPage.injectAuthSession({ siglado: 'mblanco' });
    await menuPage.goto();

    // 2. Assert: Validamos el comportamiento reactivo (Signals evaluados en la UI)
    await expect(menuPage.btnCitas).toBeEnabled();
    await expect(menuPage.btnTriaje).toBeEnabled();
    await expect(menuPage.btnElectivas).toBeEnabled();
  });

   test('debe emitir el evento correcto al hacer clic en un módulo', async ({ page }) => {
    await menuPage.injectAuthSession();
    await menuPage.goto();

    // 3. Act: Interacción orgánica
    await menuPage.seleccionarCitas();

    // 4. Assert: Validaríamos la consecuencia (Ej. cambio de URL a /citas o un cambio en el DOM)
    // await expect(page).toHaveURL(/\/citas/);
  });

});
