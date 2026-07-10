/**
 * Register Page Object
 * Interaksi dengan halaman Register GroApp
 *
 * Berdasarkan komponen aktual dari:
 * src/features/auth/presentation/pages/register/register.form.tsx
 */

import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Interface untuk data form register
 */
export interface RegisterFormData {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

/**
 * Register Page Object Model
 * Locators menggunakan aria-label, role, dan placeholder — lebih stabil dari name attribute.
 */
export class RegisterPage extends BasePage {
  // Form fields — pakai aria-label (stable, semantic)
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;

  // Terms checkbox — pakai role
  private readonly termsCheckbox: Locator;

  // Submit button — pakai role + name
  private readonly submitButton: Locator;

  // Password visibility toggles — pakai aria-label
  private readonly passwordVisibilityToggle: Locator;
  private readonly confirmPasswordVisibilityToggle: Locator;

  // Hyperlinks
  private readonly privacyPolicyLink: Locator;
  private readonly termsConditionsLink: Locator;

  // Modal titles
  private readonly privacyPolicyModalTitle: Locator;
  private readonly termsConditionsModalTitle: Locator;

  // Page title
  private readonly pageTitle: Locator;

  // Password security indicator
  private readonly passwordSecuritySection: Locator;

  /** Expose page for tests that need direct page access */
  get testPage(): Page {
    return (this as any).page;
  }

  constructor(page: Page) {
    super(page);  

    // Form fields — pakai label text via getByLabel (works with implicit label)
    this.nameInput = this.page.getByLabel(/^name\*?$/i).first();
    this.emailInput = this.page.getByLabel(/^email\*?$/i).first();
    this.phoneInput = this.page.getByLabel(/whatsapp|phone|hp|nomor/i).first();
    this.passwordInput = this.page.getByLabel(/^password\*?$/i).first();
    this.confirmPasswordInput = this.page.getByLabel(/confirm password/i).first();

    // Checkbox — role
    this.termsCheckbox = this.page.getByRole('checkbox').first();

    // Submit button — role + accessible name
    this.submitButton = this.page.getByRole('button', { name: /sign up|daftar/i }).first();

    // Password visibility toggles — aria-label mengandung show/hide password
    this.passwordVisibilityToggle = this.page.locator('button[aria-label*="password" i]').first();
    this.confirmPasswordVisibilityToggle = this.page.locator('button[aria-label*="password" i]').nth(1);

    // Hyperlinks — role + name
    this.privacyPolicyLink = this.page.getByRole('link', { name: /privacy policy|kebijakan privasi/i }).first();
    this.termsConditionsLink = this.page.getByRole('link', { name: /terms.*conditions|syarat.*ketentuan/i }).first();

    // Modal titles
    this.privacyPolicyModalTitle = this.page.getByRole('heading', { name: /privacy policy|kebijakan privasi/i }).first();
    this.termsConditionsModalTitle = this.page.getByRole('heading', { name: /terms.*conditions|syarat.*ketentuan/i }).first();

    // Page title
    this.pageTitle = this.page.getByRole('heading', { name: /account registration|pendaftaran akun/i }).first();

    // Password security section
    this.passwordSecuritySection = this.page.getByText(/security level|tingkat keamanan/i).first();
  }

  /**
   * Navigate ke halaman register
   */
  async navigate(): Promise<void> {
    await this.goto('/auth/register');
    await this.waitForPageLoad();
  }

  /**
   * Wait sampai page selesai load
   */
  async waitForPageLoad(): Promise<void> {
    await this.waitForElement(this.pageTitle);
  }

  /**
   * Isi form register dengan data lengkap
   * @param data - Data form register
   */
  async fillForm(data: RegisterFormData): Promise<void> {
    await this.waitAndFill(this.nameInput, data.name);
    await this.waitAndFill(this.emailInput, data.email);
    await this.waitAndFill(this.phoneInput, data.phone);
    await this.waitAndFill(this.passwordInput, data.password);
    await this.waitAndFill(this.confirmPasswordInput, data.confirmPassword);
  }

  /**
   * Isi field name
   */
  async fillName(name: string): Promise<void> {
    await this.waitAndFill(this.nameInput, name);
  }

  /**
   * Isi field email
   */
  async fillEmail(email: string): Promise<void> {
    await this.waitAndFill(this.emailInput, email);
  }

  /**
   * Isi field phone
   */
  async fillPhone(phone: string): Promise<void> {
    await this.waitAndFill(this.phoneInput, phone);
  }

  /**
   * Isi field password
   */
  async fillPassword(password: string): Promise<void> {
    await this.waitAndFill(this.passwordInput, password);
  }

  /**
   * Isi field confirm password
   */
  async fillConfirmPassword(confirmPassword: string): Promise<void> {
    await this.waitAndFill(this.confirmPasswordInput, confirmPassword);
  }

  /**
   * Clear field tertentu
   */
  async clearField(field: 'name' | 'email' | 'phone' | 'password' | 'confirmPassword'): Promise<void> {
    const fieldMap = {
      name: this.nameInput,
      email: this.emailInput,
      phone: this.phoneInput,
      password: this.passwordInput,
      confirmPassword: this.confirmPasswordInput,
    };
    await this.clearInput(fieldMap[field]);
  }

  /**
   * Blur (remove focus) dari field tertentu
   */
  async blurField(field: 'name' | 'email' | 'phone' | 'password' | 'confirmPassword'): Promise<void> {
    const fieldMap = {
      name: this.nameInput,
      email: this.emailInput,
      phone: this.phoneInput,
      password: this.passwordInput,
      confirmPassword: this.confirmPasswordInput,
    };
    await fieldMap[field].blur();
  }

  /**
   * Centang checkbox terms & conditions
   */
  async acceptTerms(): Promise<void> {
    await this.waitAndClick(this.termsCheckbox);
  }

  /**
   * Uncheck checkbox terms (jika sudah dicentang)
   */
  async unacceptTerms(): Promise<void> {
    const isChecked = await this.termsCheckbox.isChecked();
    if (isChecked) {
      await this.waitAndClick(this.termsCheckbox);
    }
  }

  /**
   * Check status checkbox terms
   */
  async isTermsAccepted(): Promise<boolean> {
    return await this.termsCheckbox.isChecked();
  }

  /**
   * Submit form register
   */
  async submit(): Promise<void> {
    await this.waitAndClick(this.submitButton);
  }

  /**
   * Check apakah submit button enabled
   */
  async isSubmitButtonEnabled(): Promise<boolean> {
    return await this.isEnabled(this.submitButton);
  }

  /**
   * Check apakah submit button dalam state loading
   */
  async isSubmitButtonLoading(): Promise<boolean> {
    const ariaDisabled = await this.getAttribute(this.submitButton, 'aria-disabled');
    return ariaDisabled === 'true';
  }

  /**
   * Toggle visibility password (show/hide)
   */
  async togglePasswordVisibility(): Promise<void> {
    await this.waitAndClick(this.passwordVisibilityToggle);
  }

  /**
   * Toggle visibility confirm password (show/hide)
   */
  async toggleConfirmPasswordVisibility(): Promise<void> {
    await this.waitAndClick(this.confirmPasswordVisibilityToggle);
  }

  /**
   * Get password input type (password atau text)
   */
  async getPasswordInputType(): Promise<string | null> {
    return await this.getAttribute(this.passwordInput, 'type');
  }

  /**
   * Get confirm password input type (password atau text)
   */
  async getConfirmPasswordInputType(): Promise<string | null> {
    return await this.getAttribute(this.confirmPasswordInput, 'type');
  }

  /**
   * Klik link Privacy Policy (membuka modal)
   */
  async clickPrivacyPolicyLink(): Promise<void> {
    await this.waitAndClick(this.privacyPolicyLink);
  }

  /**
   * Klik link Terms & Conditions (membuka modal)
   */
  async clickTermsConditionsLink(): Promise<void> {
    await this.waitAndClick(this.termsConditionsLink);
  }

  /**
   * Check apakah modal Privacy Policy terbuka
   */
  async isPrivacyPolicyModalOpen(): Promise<boolean> {
    return await this.isVisible(this.privacyPolicyModalTitle);
  }

  /**
   * Check apakah modal Terms & Conditions terbuka
   */
  async isTermsConditionsModalOpen(): Promise<boolean> {
    return await this.isVisible(this.termsConditionsModalTitle);
  }

  /**
   * Check apakah password security section muncul
   */
  async isPasswordSecurityVisible(): Promise<boolean> {
    return await this.isVisible(this.passwordSecuritySection);
  }

  /**
   * Get error message untuk field tertentu
   */
  getErrorMessage(field: 'name' | 'email' | 'phone' | 'password' | 'confirmPassword'): Locator {
    const fieldMap = {
      name: this.nameInput,
      email: this.emailInput,
      phone: this.phoneInput,
      password: this.passwordInput,
      confirmPassword: this.confirmPasswordInput,
    };
    return fieldMap[field].locator('..').locator('[class*="error"], [role="alert"]');
  }

  /**
   * Check apakah error message visible untuk field tertentu
   */
  async hasErrorMessage(field: 'name' | 'email' | 'phone' | 'password' | 'confirmPassword'): Promise<boolean> {
    const errorLocator = this.getErrorMessage(field);
    return await this.isVisible(errorLocator);
  }

  /**
   * Get text dari error message
   */
  async getErrorText(field: 'name' | 'email' | 'phone' | 'password' | 'confirmPassword'): Promise<string> {
    const errorLocator = this.getErrorMessage(field);
    return await this.getText(errorLocator);
  }

  /**
   * Check apakah email field dalam state disabled (untuk kasus invitation)
   */
  async isEmailFieldDisabled(): Promise<boolean> {
    return !(await this.isEnabled(this.emailInput));
  }

  /**
   * Get current value dari input field
   */
  async getFieldValue(field: 'name' | 'email' | 'phone' | 'password' | 'confirmPassword'): Promise<string> {
    const fieldMap = {
      name: this.nameInput,
      email: this.emailInput,
      phone: this.phoneInput,
      password: this.passwordInput,
      confirmPassword: this.confirmPasswordInput,
    };
    return await this.getValue(fieldMap[field]);
  }

  /**
   * Focus ke field tertentu
   */
  async focusField(field: 'name' | 'email' | 'phone' | 'password' | 'confirmPassword'): Promise<void> {
    const fieldMap = {
      name: this.nameInput,
      email: this.emailInput,
      phone: this.phoneInput,
      password: this.passwordInput,
      confirmPassword: this.confirmPasswordInput,
    };
    await fieldMap[field].focus();
  }

  /**
   * Trigger validasi pada field dengan cara: isi, hapus, blur
   */
  async triggerRequiredValidation(field: 'name' | 'email' | 'phone' | 'password' | 'confirmPassword'): Promise<void> {
    const fieldMap = {
      name: this.nameInput,
      email: this.emailInput,
      phone: this.phoneInput,
      password: this.passwordInput,
      confirmPassword: this.confirmPasswordInput,
    };

    const locator = fieldMap[field];
    await this.waitAndFill(locator, 'x');
    await this.clearInput(locator);
    await locator.blur();
  }
}
