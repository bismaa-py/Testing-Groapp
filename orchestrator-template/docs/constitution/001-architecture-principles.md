# Architecture Principles — GroApp E2E Testing

Prinsip arsitektur teknis untuk proyek testing ini.

---

## 1. Layer Architecture

```
Test Specs (e2e/specs/)
    ↓ calls
Use Cases (e2e/services/)
    ↓ orchestrates
Page Objects & API Clients (e2e/pages/, e2e/api/)
    ↓ uses
Data & Utils (e2e/data/, e2e/utils/)
```

### Layer Responsibilities

| Layer | Tanggung Jawab | Akses |
|-------|---------------|-------|
| **Test Specs** | Arrange-Act-Assert; import dari `@fixtures`; beri tag `@smoke`/`@regression` | Use case, fixture types |
| **Use Cases** | Orkestrasi page objects & API; business logic flow | Page objects, API clients |
| **Page Objects** | Interaksi dengan elemen DOM; semua locator di sini | BasePage, Playwright Page |
| **API Clients** | HTTP calls ke backend; request/response types | BaseApiClient |
| **Data Generators** | Data test dinamis (Faker + timestamp) | Types only |
| **Utils** | Wait strategies, helpers | Types only |

### No Direct Access Rules

```
Test spec → page.locator('input[name="email"]')     ← LANGGAR
Test spec → registerPage.fillEmail()                 ← BENAR
```

## 2. Page Object Model

Page object wajib:
- Satu class per halaman/fitur
- Locator sebagai `private readonly` field
- Method return values untuk assertion, bukan assertion di dalam
- Nama method deskriptif: `fillName()`, `hasErrorMessage()`, `isTermsAccepted()`

```typescript
// ✅ Benar
async fillName(name: string): Promise<void> {
  await this.waitAndFill(this.nameInput, name);
}

// ❌ Salah — assertion di page object
async fillName(name: string): Promise<void> {
  await this.waitAndFill(this.nameInput, name);
  expect(await this.hasErrorMessage('name')).toBe(false);
}
```

## 3. API Client Pattern

Extend `BaseApiClient`, tidak buat HTTP calls langsung di test spec atau use case.

```typescript
// ✅ Benar — API call via client
const result = await this.authApi.register(payload);

// ❌ Salah — fetch/axios langsung di test
const res = await page.request.post(url, { data: payload });
```

## 4. Data Generation

- Gunakan `generateValidUser()` untuk happy path.
- Weak/invalid data gunakan generator functions: `generateWeakPassword()`, `generateInvalidEmail()`, dll.
- Setiap run → data baru (timestamp + random).
- Static data hanya untuk referensi/constant.

## 5. Wait Strategies

Prioritas:
1. `waitForApiResponse()` — tunggu API call selesai
2. `expect(locator).toBeVisible()` — tunggu elemen muncul
3. `page.waitForURL()` — tunggu navigasi
4. `getCustomTimeout()` — timeout dari config

**Dilarang:** `page.waitForTimeout(N)` statis.

## 6. Test Tagging

| Tag | Kapan dipakai | Contoh |
|-----|--------------|--------|
| `@smoke` | Happy path, verify basic flow works | REG-01 |
| `@regression` | Validation, edge, security, API behavior | REG-02 s/d REG-26 |
