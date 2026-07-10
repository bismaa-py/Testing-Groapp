# GroApp Register Testing

## Project Context

This is a **standalone E2E testing project** for the Register feature of GroApp application, built with:
- **Playwright** for browser automation
- **TypeScript** with strict mode
- **Clean Architecture** pattern
- **Page Object Model** (POM)
- **Real API** (no mocking)

**Root Project Path**: `C:\Users\NANDA\OneDrive\Dokumen\Folder Bisma\Testing Groapp`

## Architecture Overview

Project follows **4-layer Clean Architecture**:

```
Test Specs (e2e/specs/)
    ↓ calls
Use Cases (e2e/services/)
    ↓ orchestrates
Page Objects & API Clients (e2e/pages/, e2e/api/)
    ↓ uses
Data & Utils (e2e/data/, e2e/utils/)
```

### Key Principles

1. **Separation of Concerns**: Each layer has single responsibility
2. **No Direct Locator Access**: Tests call use cases, not page objects directly
3. **No Mocking**: All tests hit real API endpoints
4. **Dynamic Timeouts**: All timeouts from environment config
5. **Type Safety**: Full TypeScript, no `any` types

## File Organization

```
e2e/
├── config/          # Environment & timeout config
├── fixtures/        # Playwright fixtures (DI)
├── pages/           # Page Object Model
├── services/        # Use cases (business logic)
├── api/             # API clients
├── data/            # Test data generators & constants
├── utils/           # Wait utilities
└── specs/           # Test cases
    └── register/    # Register feature tests
```

## Important Files

### Configuration
- `playwright.config.ts` - Playwright configuration dengan dynamic timeout
- `.env.dev` / `.env.staging` - Environment-specific config
- `e2e/config/env.config.ts` - Environment loader

### Core Architecture
- `e2e/fixtures/index.ts` - **Import point** untuk semua tests
- `e2e/pages/register.page.ts` - Register page interactions
- `e2e/services/register.usecase.ts` - Register business logic
- `e2e/api/auth.api.ts` - Auth API service

### Test Data
- `e2e/data/generators/user.generator.ts` - Dynamic test data (Faker)
- `e2e/data/static/register.data.ts` - Static constants

## When Modifying Tests

### Adding New Test Case

1. **Identify the right spec file**:
   - Positive: `register.positive.spec.ts`
   - Negative validation: `register.negative.spec.ts`
   - Format/business: `register.format-business-rule.spec.ts`
   - Edge cases: `register.edge.spec.ts`
   - Security: `register.security.spec.ts`
   - API behavior: `register.api-behavior.spec.ts`

2. **Follow test structure**:
   ```typescript
   import { test, expect } from '@fixtures';
   import { generateValidUser } from '@data/generators/user.generator';
   
   test('REG-XX: description', async ({ page, registerPage, authApi }) => {
     // Arrange
     const userData = generateValidUser();
     
     // Act
     await registerPage.navigate();
     // ... actions
     
     // Assert
     await expect(page).toHaveURL(...);
   });
   ```

3. **Update documentation**:
   - Add test ID in README.md test matrix
   - Update test count in README overview

### Modifying Page Objects

**File**: `e2e/pages/register.page.ts`

- Only update if UI changes (new fields, renamed attributes)
- Keep methods focused (single responsibility)
- Return values for assertions, not do assertions
- Example:
  ```typescript
  async fillName(name: string): Promise<void> {
    await this.waitAndFill(this.nameInput, name);
  }
  ```

### Modifying Use Cases

**File**: `e2e/services/register.usecase.ts`

- Add new methods for complex flows
- Orchestrate page objects, don't duplicate logic
- Example:
  ```typescript
  async registerNewUser(data: RegisterFormData): Promise<RegisterResult> {
    await this.registerPage.navigate();
    await this.registerPage.fillForm(data);
    await this.registerPage.acceptTerms();
    await this.registerPage.submit();
    return { submitted: true };
  }
  ```

### Modifying API Clients

**File**: `e2e/api/auth.api.ts`

- Only modify if API contract changes
- Keep request/response types in sync with backend
- Use `BaseApiClient` methods (get, post, put, delete)

### Adding Test Data

**Dynamic data** (Faker): `e2e/data/generators/user.generator.ts`
- Add generator functions for new data patterns
- Ensure uniqueness (timestamps, random strings)

**Static data**: `e2e/data/static/register.data.ts`
- Add constants, error messages, validation patterns
- Use for reference data, not test data

## Rules for AI Agents

### ✅ MUST DO

1. **Always use fixtures**: Import `{ test, expect }` from `@fixtures`, never from `@playwright/test`
2. **Generate unique data**: Use `generateValidUser()` or Faker for test data
3. **Use dynamic waits**: `waitForApiResponse`, `waitForElement`, `expect(locator).toBeVisible()`
4. **Follow layer boundaries**: Tests → Use Cases → Page Objects → Elements
5. **Match project structure**: Keep files in correct folders
6. **Use path aliases**: `@fixtures`, `@pages`, `@services`, `@api`, `@data`, `@utils`

### ❌ MUST NOT

1. **No static waits**: Never `page.waitForTimeout(5000)`
2. **No hardcoded timeouts**: All timeouts from env config
3. **No static test data**: No hardcoded emails like `test@mail.com`
4. **No locator in tests**: Tests call use cases, not page objects directly
5. **No mocking**: Tests must hit real API endpoints
6. **No breaking layers**: Tests can't import page object locators

## Common Tasks

### Task: Add test for new validation rule

1. Identify spec file (usually `register.negative.spec.ts` or `register.format-business-rule.spec.ts`)
2. Generate invalid data using generators
3. Trigger validation (fill → blur or submit)
4. Assert error message visible
5. Add test ID (REG-XX) and update README

### Task: UI changed, test failing

1. Check `e2e/pages/register.page.ts`
2. Update locators to match new UI
3. Run specific test: `npx playwright test -g "REG-01"`
4. Use inspector if needed: `npx playwright test --debug`

### Task: Add new field to form

1. Add locator to `register.page.ts`:
   ```typescript
   private readonly newFieldInput = this.page.locator('input[name="newField"]');
   ```
2. Add method to interact:
   ```typescript
   async fillNewField(value: string): Promise<void> {
     await this.waitAndFill(this.newFieldInput, value);
   }
   ```
3. Update `RegisterFormData` interface
4. Update `fillForm()` method
5. Update use case if needed
6. Update data generator

### Task: API endpoint changed

1. Update `e2e/api/auth.api.ts`
2. Update request/response types
3. Update endpoint URL
4. Update headers if needed
5. Run API-specific tests: `npm run test:api`

## Debugging

### Use Playwright Inspector
```bash
npx playwright test --debug
```

### View Test Report
```bash
npm run report
```

### Run Single Test
```bash
npx playwright test -g "REG-01"
```

### Run with Console Logs
```bash
npx playwright test --headed
```

### Check Test Output
```bash
npx playwright test e2e/specs/register/register.positive.spec.ts
```

## Environment Setup

Before running tests, ensure:

1. `.env.dev` or `.env.staging` exists
2. `BASE_URL` points to running application
3. `API_BASE_URL` points to correct API
4. Application is accessible (server running if localhost)

## Test Coverage Status

**Total: 63 test cases**

- ✅ Positive: 8 tests
- ❌ Negative (validation): 12 tests
- ❌ Negative (format): 14 tests
- 🔀 Edge & boundary: 11 tests
- 🔒 Security: 9 tests
- 🌐 API behavior: 9 tests

## Integration with GroApp

This project tests the Register feature of GroApp application located at:
`C:\Users\NANDA\OneDrive\Dokumen\Folder Bisma\smartlinkid-fe-groapp-access-web-d5f08ba528ae`

**Key integration points**:
- Form structure: `src/features/auth/presentation/pages/register/register.form.tsx`
- API contract: `src/features/auth/infrastructure/api/auth.api.ts`
- Request DTOs: `src/features/auth/infrastructure/api/auth-request.dto.ts`
- Response DTOs: `src/features/auth/infrastructure/api/auth-response.dto.ts`

Page objects and API clients are built to match actual implementation.

## Final Notes

- **Clean Architecture is mandatory**: Always respect layer boundaries
- **No shortcuts**: Don't bypass use cases to access page objects directly
- **Type safety**: Keep TypeScript strict mode, no `any` types
- **Documentation**: Update README when adding tests
- **Test isolation**: Each test should be independent (unique data)
- **Real API**: Never mock API responses, use real endpoints

When in doubt, follow existing patterns in the codebase.
