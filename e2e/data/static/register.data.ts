/**
 * Static Test Data untuk Register
 * Semua data test case yang konsisten dan reusable
 *
 * TESTING STRATEGY:
 * - UI Only: Tidak ada API assertions, fokus ke behavior UI
 * - Static Data: Semua test data dari file ini
 * - No Timeouts: Playwright auto-wait cukup
 */

import type { RegisterFormData } from '../../pages/register.page';

/**
 * ============================================================================
 * VALID USERS
 * ============================================================================
 */

export const VALID_USER_REFERENCE: RegisterFormData = {
  name: 'John Doe',
  email: 'test.user@gmail.com',
  phone: '081234567890',
  password: 'ValidPass123!',
  confirmPassword: 'ValidPass123!',
};

/**
 * Generate unique email untuk test (timestamp + random)
 * Dipakai untuk menghindari duplicate di real API
 */
export function generateUniqueEmail(): string {
  return `test.${Date.now()}.${Math.random().toString(36).slice(2, 6)}@gmail.com`;
}

/**
 * Generate valid user dengan unique email (untuk test real API)
 * Field lain pakai dari VALID_USER_REFERENCE
 */
export function generateValidUser(): RegisterFormData {
  return {
    ...VALID_USER_REFERENCE,
    email: generateUniqueEmail(),
  };
}

/**
 * ============================================================================
 * NAME TEST CASES
 * ============================================================================
 */

export const NAME_TEST_CASES = {
  valid: [
    { name: 'John Doe', label: 'simple' },
    { name: 'John Michael Doe', label: 'with middle name' },
    { name: 'Dr. John Doe', label: 'with prefix' },
    { name: 'John Doe Jr.', label: 'with suffix' },
    { name: 'Dr. John Doe Sr.', label: 'with prefix and suffix' },
  ],
  invalid: [
    { name: 'John123', label: 'with numbers' },
    { name: 'John@Doe', label: 'with @ symbol' },
    { name: 'John😀Doe', label: 'with emoji' },
    { name: 'John#$%Doe', label: 'with special chars' },
  ],
  boundary: [
    { name: 'A', label: 'single char (min)' },
    { name: 'Alexander Christopher Montgomery Wellington', label: 'long name' },
    { name: '   ', label: 'whitespace only' },
  ],
};

/**
 * ============================================================================
 * EMAIL TEST CASES
 * ============================================================================
 */

export const EMAIL_TEST_CASES = {
  valid: [
    { email: 'john.doe@gmail.com', label: 'simple' },
    { email: 'john+tag@gmail.com', label: 'with plus' },
    { email: 'test.groapp.1234567890.abc@gmail.com', label: 'long subdomain' },
  ],
  invalid: [
    { email: 'testmail.com', label: 'no @' },
    { email: 'test@', label: 'no domain' },
    { email: '@gmail.com', label: 'no username' },
    { email: 'test@@gmail.com', label: 'multiple @' },
    { email: 'test @gmail.com', label: 'with space' },
  ],
};

/**
 * ============================================================================
 * PHONE TEST CASES
 * ============================================================================
 */

export const PHONE_TEST_CASES = {
  valid: [
    { input: '081234567890', expected: '81234567890', label: 'with 0 prefix' },
    { input: '81234567890', expected: '81234567890', label: 'without prefix' },
    { input: '+6281234567890', expected: '81234567890', label: 'with +62 prefix' },
    { input: '6281234567890', expected: '81234567890', label: 'with 62 prefix' },
    { input: '0812345678', expected: '812345678', label: '10 digits (min)' },
    { input: '08123456789012', expected: '8123456789012', label: '13 digits (max)' },
  ],
  invalid: [
    { input: '08123', label: 'too short (<9 digits)' },
    { input: '081234567890123456', label: 'too long (>13 digits)' },
    { input: '0812345abcde', label: 'with letters' },
    { input: '0812-345-6789', label: 'with dashes' },
  ],
};

/**
 * ============================================================================
 * PASSWORD TEST CASES
 * ============================================================================
 */

export const PASSWORD_TEST_CASES = {
  strong: [
    'StrongPass123!',
    'MySecure@Pass456',
    'Test#Password789',
    'ValidPass1@',
  ],
  weak: {
    tooShort: 'Ab1!',
    noUppercase: 'password123!',
    noLowercase: 'PASSWORD123!',
    noNumber: 'Password!',
    noSymbol: 'Password123',
    common: 'password',
  },
};

/**
 * ============================================================================
 * ERROR MESSAGES
 * ============================================================================
 */

export const ERROR_MESSAGES = {
  name: {
    required: /name is required|nama wajib diisi/i,
    invalidChar: /not allowed|tidak diperbolehkan/i,
  },
  email: {
    required: /email is required|email wajib diisi/i,
    format: /valid email|format yang benar|format email/i,
    duplicate: /already used|sudah dipakai/i,
  },
  phone: {
    required: /whatsapp.*required|nomor.*wajib diisi/i,
    format: /valid.*whatsapp|format.*nomor/i,
  },
  password: {
    required: /password is required|kata sandi wajib diisi/i,
    tooShort: /at least 8|minimal 8/i,
    uppercase: /uppercase/i,
    lowercase: /lowercase/i,
    number: /number|angka/i,
    symbol: /symbol|special/i,
  },
  confirmPassword: {
    required: /confirm.*required|konfirmasi.*wajib/i,
    mismatch: /do not match|tidak sama|please check again/i,
  },
  terms: {
    required: /agree|menyetujui/i,
  },
  general: {
    failed: /failed|error|gagal/i,
  },
};

/**
 * ============================================================================
 * BOUNDARY VALUES
 * ============================================================================
 */

export const BOUNDARY_VALUES = {
  name: {
    minLength: 1,
    maxLength: 255,
    empty: '',
    whitespace: '   ',
  },
  email: {
    maxLength: 255,
    empty: '',
  },
  phone: {
    minLength: 9,
    maxLength: 13,
    empty: '',
  },
  password: {
    minLength: 8,
    maxLength: 128,
    empty: '',
  },
};
