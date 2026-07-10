# SOP Registry — GroApp E2E Testing

Daftar Standard Operating Procedure untuk proyek testing Register GroApp.

---

## SOP Index

| Kode | Nama | Dipakai untuk |
|---|---|---|
| `NEW-TEST` | Add New Test | Tambah test case baru |
| `FIX-TEST` | Fix Failed Test | Perbaiki test yang gagal |
| `MOCK` | Mock API Response | Tambah mock response untuk test |

---

## SOP: NEW-TEST — Add New Test Case

**Urutan fase:**

```
[identify] → [write] → [run] → [verify]
```

| Fase | Deskripsi |
|---|---|
| `identify` | Pilih spec file, tentukan REG-ID baru |
| `write` | Tulis test sesuai layer architecture |
| `run` | `npm test` untuk verify |
| `verify` | Test hijau, update README matrix |

### Guidelines

1. **Spec file** — pilih berdasarkan kategori:
   - Positive/happy path → `register.positive.spec.ts` (bila di-split) atau `register.spec.ts`
   - Validation → `register.negative.spec.ts`
   - Format/rule → `register.format-business-rule.spec.ts`
   - Security → `register.security.spec.ts`
   - API behavior → `register.api-behavior.spec.ts`

2. **REG-ID** — gunakan sequential number atau suffix letter (REG-01, REG-01b, REG-01c).

3. **Layer** — test spec → use case → page object. Jangan bypass.

4. **Data** — selalu `generateValidUser()` atau generator functions. Tidak hardcode.

5. **Tag** — `@smoke` untuk happy path, `@regression` untuk sisanya.

### Example

```typescript
test('REG-XX: weak password without number ditolak UI', async ({ page, registerPage }) => {
  const userData = generateValidUser();
  userData.password = generateWeakPassword('no_number');
  userData.confirmPassword = userData.password;

  await registerPage.navigate();
  await registerPage.fillForm(userData);
  await registerPage.acceptTerms();

  // Client-side validation expected — no API call made
  await expect(page.getByText(/number|angka/i)).toBeVisible({ timeout: 5000 });
});
```

---

## SOP: FIX-TEST — Fix Failed Test

**Urutan fase:**

```
[identify] → [root-cause] → [fix] → [run] → [verify]
```

| Fase | Deskripsi |
|---|---|
| `identify` | Run test, catat error + snapshot |
| `root-cause` | Bandingkan error dengan known patterns di `002-bug-fixes-pattern.md` |
| `fix` | Apply fix — page object / use case / spec |
| `run` | `npm test` |
| `verify` | Test hijau |

### Fix Decision Tree

```
Test gagal
  ├── API returns unexpected status (201 vs 409/422)
  │     → Mock response (Pattern A)
  ├── Phone normalization mismatch
  │     → Assert normalized value (Pattern B)
  ├── Error displayed before API call (client-side)
  │     → Remove waitForApiResponse, assert visible (Pattern C)
  ├── aria-disabled / loading state timing
  │     → Use expect().toBeDisabled() (Pattern D)
  └── Error text mismatch on mock
        → Adjust regex (Pattern E)
```

### Adding Pattern

Jika error tidak cocok pattern yang ada:
1. Tambah entry di `002-bug-fixes-pattern.md`
2. Apply fix
3. Run test
4. Verify hijau
5. Update pattern jika perlu

---

## SOP: MOCK — Mock API Response

**Urutan fase:**

```
[identify] → [mock] → [assert] → [cleanup] → [verify]
```

### When to Mock

- API permissive (test env tidak enforce validation)
- Testing error display (REG-26 series)
- Testing slow response / timeout (REG-25 series)
- Testing network failure recovery

### When NOT to Mock

- Testing real API integration (REG-01, REG-24)
- Testing data persistence
- Testing actual redirect flow

### Template

```typescript
test('REG-XX: ...', async ({ page, registerPage }) => {
  // Setup
  let requestCount = 0;
  await page.route('**/access/v1/auth/register', async (route) => {
    requestCount++;
    if (requestCount === 1) {
      await route.continue(); // Real API
    } else {
      // Mocked error response
      await route.fulfill({
        status: XXX,
        contentType: 'application/json',
        body: JSON.stringify({ ... }),
      });
    }
  });

  try {
    // Test steps
    await registerPage.navigate();
    // ...
  } finally {
    await page.unroute('**/access/v1/auth/register');
  }
});
```

### Common Status Codes

| Status | Use case |
|--------|----------|
| `201` | Register success |
| `400` | Bad request / validation |
| `409` | Duplicate email/phone |
| `422` | Validation error (structured errors) |
| `500` | Internal server error |
| `503` | Service unavailable |

---

## Adding SOP Baru

1. Tulis file di `docs/workflows/{kode}-{nama-lowercase}.md`
2. Isi: deskripsi, urutan fase, guidelines
3. Daftarkan di file ini (tabel SOP Index)
