/**
 * Fixtures Index
 * Merge semua fixtures menjadi satu test instance
 *
 * File ini adalah single source of truth untuk import test dan expect
 * di semua test specs
 */

import { test as pageFixture } from './pages.fixture';

/**
 * Merged test dengan semua fixtures:
 * - Page Objects (registerPage, dll)
 *
 * Usage di test spec:
 * ```ts
 * import { test, expect } from '@fixtures';
 *
 * test('my test', async ({ registerPage }) => {
 *   // registerPage otomatis tersedia
 * });
 * ```
 */
export const test = pageFixture;

/**
 * Re-export expect dari Playwright
 * Sehingga semua test cukup import dari satu tempat
 */
export { expect } from '@playwright/test';

/**
 * Type definitions untuk test fixtures
 */
export type { RegisterFormData } from '../pages/register.page';