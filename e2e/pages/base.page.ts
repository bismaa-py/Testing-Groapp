/**
 * Base Page Object
 * Parent class untuk semua Page Objects dengan common methods
 */

import { Page, Locator } from '@playwright/test';

export abstract class BasePage {
  constructor(public readonly page: Page) {}

  /**
   * Navigate ke path tertentu
   * @param path - Path relatif dari baseURL
   */
  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }

  /**
   * Reload halaman saat ini
   */
  async reload(): Promise<void> {
    await this.page.reload();
  }

  /**
   * Get current URL
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Wait dan fill input field
   * @param locator - Playwright Locator
   * @param value - Value yang akan diisi
   */
  protected async waitAndFill(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  /**
   * Wait dan click element
   * @param locator - Playwright Locator
   */
  protected async waitAndClick(locator: Locator): Promise<void> {
    await locator.click();
  }

  /**
   * Clear input field
   * @param locator - Playwright Locator
   */
  protected async clearInput(locator: Locator): Promise<void> {
    await locator.clear();
  }

  /**
   * Check jika element visible
   * @param locator - Playwright Locator
   */
  protected async isVisible(locator: Locator): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Check jika element enabled (not disabled)
   * @param locator - Playwright Locator
   */
  protected async isEnabled(locator: Locator): Promise<boolean> {
    return await locator.isEnabled();
  }

  /**
   * Get text dari element
   * @param locator - Playwright Locator
   */
  protected async getText(locator: Locator): Promise<string> {
    return await locator.textContent() || '';
  }

  /**
   * Get value dari input field
   * @param locator - Playwright Locator
   */
  protected async getValue(locator: Locator): Promise<string> {
    return await locator.inputValue();
  }

  /**
   * Get attribute value dari element
   * @param locator - Playwright Locator
   * @param attributeName - Nama attribute
   */
  protected async getAttribute(locator: Locator, attributeName: string): Promise<string | null> {
    return await locator.getAttribute(attributeName);
  }

  /**
   * Wait for element dengan state tertentu
   * @param locator - Playwright Locator
   * @param state - State yang ditunggu (visible, hidden, attached, detached)
   */
  protected async waitForElement(
    locator: Locator,
    state: 'visible' | 'hidden' | 'attached' | 'detached' = 'visible'
  ): Promise<void> {
    await locator.waitFor({ state });
  }

  /**
   * Scroll element into view
   * @param locator - Playwright Locator
   */
  protected async scrollIntoView(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  /**
   * Press keyboard key
   * @param key - Key name (e.g., 'Enter', 'Tab', 'Escape')
   */
  async pressKey(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }
}
