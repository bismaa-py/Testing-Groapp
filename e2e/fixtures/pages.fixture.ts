/**
 * Pages Fixture (yang menyiapkan page untuk test)
 * Dependency injection untuk Page Objects
 * 
 * Menggunakan Playwright's test.extend untuk inject Page Objects
 * ke dalam test context secara otomatis
 */

import { test as base } from '@playwright/test';
import { RegisterPage } from '../pages/register.page';

/**
 * Extended test type dengan Page Objects
 */
type PagesFixtures = {
  registerPage: RegisterPage;
  // Tambahkan page objects lain di sini jika perlu
  // loginPage: LoginPage;
  // dashboardPage: DashboardPage;
};

/**
 * Extend Playwright test dengan Page Objects fixtures
 */
export const test = base.extend<PagesFixtures>({
  /**
   * RegisterPage fixture
   * Otomatis tersedia di setiap test sebagai parameter
   * 
   * @example
   * test('should register', async ({ registerPage }) => {
   *   await registerPage.navigate();
   *   // ...
   * });
   */
  registerPage: async ({ page }, use) => {
    const registerPage = new RegisterPage(page);
    await use(registerPage);
  },
  
  // Template untuk page objects lain:
  // loginPage: async ({ page }, use) => {
  //   const loginPage = new LoginPage(page);
  //   await use(loginPage);
  // },
});

export { expect } from '@playwright/test';
