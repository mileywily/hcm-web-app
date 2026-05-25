import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Reglas estrictas de a11y: Selección por label visible y roles
    this.usernameInput = page.getByLabel(/Usuario/i);
    this.passwordInput = page.getByLabel(/Clave/i);
    this.submitButton = page.getByRole('button', { name: /Acceder/i });
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.usernameInput.press('Tab');
    await this.passwordInput.fill(password);
    await this.usernameInput.press('Tab');
    await this.submitButton.click();
  }
}
