/**
 * Environment Configuration
 * Load environment variables untuk testing
 */

export interface EnvironmentConfig {
  baseUrl: string;
  apiBaseUrl: string;
  environment: 'dev' | 'staging' | 'production';
}

/**
 * Load environment config berdasarkan TEST_ENV
 * Default: dev
 */
export function loadEnvConfig(): EnvironmentConfig {
  const env = process.env.TEST_ENV || 'dev';

  return {
    baseUrl: process.env.BASE_URL || '',
    apiBaseUrl: process.env.API_BASE_URL || '',
    environment: env as 'dev' | 'staging' | 'production',
  };
}