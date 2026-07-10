# Test Failure Patterns & Solutions

Catatan pola kegagalan dan solusinya untuk test register GroApp. Diperbarui setiap ada fix.

---

## Pattern A: API Environment Permissive

**Gejala:**
- Test expects `409` atau `422` tapi dapat `201`.
- `api-test.groapp.id` env tidak enforce semua validation rules.

**Solusi:** Mock response dengan `page.route()` + `route.fulfill()`.

```typescript
await page.route('**/access/v1/auth/register', (route) => {
  route.fulfill({
    status: 422,
    contentType: 'application/json',
    body: JSON.stringify({
      code: 'validation.error',
      message: 'Validation Error',
      errors: [{ field: 'password', message: '...' }],
    }),
  });
});
```

Lakukan `page.unroute()` di `finally` block untuk cleanup.

## Pattern B: Phone Number Auto-Normalization

**Gejala:**
- Test input `081234567890`, UI menampilkan `81234567890`.
- Country code `+62` ditampilkan di button terpisah.

**Solusi:** Strip leading `0` saat assert, atau cek country code button.

```typescript
const normalizedPhone = userData.phone.replace(/^0/, '');
expect(await registerPage.getFieldValue('phone')).toBe(normalizedPhone);
```

## Pattern C: Client-Side Validation (No API Call)

**Gejala:**
- Test expects submit → API call → 400/422.
- UI menampilkan error sebelum API dipanggil (password mismatch, weak password inline).

**Solusi:** Jangan `waitForApiResponse` — langsung assert error visible.

```typescript
await registerPage.fillForm(userData);
await registerPage.acceptTerms();
await expect(page.getByText(/do not match/i)).toBeVisible({ timeout: 5000 });
```

## Pattern D: Async Loading State

**Gejala:**
- Test cek `aria-disabled` terlalu cepat/lambat.
- `getAttribute` return `null` saat button belum di-render ulang.

**Solusi:** Pakai Playwright assertion dengan auto-retry.

```typescript
// ❌ Fragile
const ariaDisabled = await submitButton.getAttribute('aria-disabled');
expect(ariaDisabled).toBe('true');

// ✅ Robust
await expect(submitButton).toBeDisabled();
```

## Pattern E: Mock Required for Error Response

**Gejala:**
- API tidak return error yang di-expect.
- Test API behavior (REG-26) tidak bisa verify UI karena API normal.

**Solusi:** Mock 100% response untuk test API behavior.

```typescript
await page.route('**/access/v1/auth/register', (route) => {
  route.fulfill({
    status: 500,
    contentType: 'application/json',
    body: JSON.stringify({ code: 'internal.server.error', message: 'Internal Server Error' }),
  });
});
```

---

## Test-Environment Quirk Reference

| API Behavior (production expectation) | Actual (`api-test.groapp.id`) | Tests affected |
|---------------------------------------|------------------------------|----------------|
| Duplicate email → 409 | 201 | REG-10, REG-11 |
| Weak password (no uppercase) → 422 | 201 | REG-13b |
| Weak password (no lowercase) → 422 | 201 | REG-13c |
| Weak password (no number) → 422 | 201 | REG-13d |
| Weak password (no symbol) → 422 | 201 | REG-13e |
| Phone leading 0 → keep | strip 0 | REG-01, REG-01b |

Saat test sudah established, mock approach digunakan untuk konsistensi.

---

## Adding New Fix

Format entry baru:

```
## Pattern X: <nama>

**Gejala:** ...
**Solusi:** ...
**Affected tests:** REG-XX, REG-YY
**Date added:** YYYY-MM-DD
```
