# GroApp Register - Pengujian E2E

Pengujian otomatis untuk fitur Registrasi aplikasi GroApp menggunakan Playwright dengan arsitektur Clean Architecture dan pola Page Object Model (POM).

## 📋 Daftar Isi

- [Ringkasan](#ringkasan)
- [Arsitektur](#arsitektur)
- [Struktur Proyek](#struktur-proyek)
- [Prasyarat](#prasyarat)
- [Instalasi](#instalasi)
- [Konfigurasi](#konfigurasi)
- [Menjalankan Test](#menjalankan-test)
- [Cakupan Test](#cakupan-test)
- [Menulis Test](#menulis-test)
- [Praktik Terbaik](#praktik-terbaik)
- [Pemecahan Masalah](#pemecahan-masalah)

## 🎯 Ringkasan

Proyek ini menyediakan pengujian E2E secara menyeluruh untuk fitur Registrasi aplikasi GroApp dengan fokus pada:

- **Clean Architecture**: Pemisahan layer yang jelas (Page Objects, Use Cases, API, Data)
- **Tanpa Mocking**: Semua test mengakses API asli sesuai environment
- **Timeout Dinamis**: Semua timeout diturunkan dari konfigurasi environment
- **Keamanan Tipe**: Full TypeScript dengan mode strict
- **Mudah Dipelihara**: Pola POM untuk mengisolasi perubahan UI

### Cakupan Test

Total **42 test case** yang mencakup:
- ✅ Skenario positif (8 test)
- ❌ Skenario negatif - validasi dasar (7 test)
- ❌ Skenario negatif - format & aturan bisnis (11 test)
- 🔀 Kasus batas & edge case (5 test)
- 🔒 Keamanan & ketahanan (7 test)
- 🌐 Perilaku API (4 test)

## 🏗 Arsitektur

Proyek mengikuti **Clean Architecture** dengan 4 layer utama:

```
┌─────────────────────────────────────────┐
│         Layer Test Specs                │  ← Kasus uji (REG-01, REG-02, ...)
├─────────────────────────────────────────┤
│      Layer Domain / Use Case            │  ← Logika bisnis (RegisterUseCase)
├─────────────────────────────────────────┤
│    Page Objects & Klien API             │  ← Interaksi UI & API
├─────────────────────────────────────────┤
│        Layer Data & Utilitas            │  ← Generator data test & fungsi bantu
└─────────────────────────────────────────┘
```

### Tanggung Jawab Tiap Layer

| Layer | Tanggung Jawab | Tidak Boleh Akses |
|-------|---------------|-------------------|
| **Test Specs** | Arrange-Act-Assert, memanggil use case | Locator, panggilan API langsung |
| **Use Case** | Mengorkestrasi page object & API | Detail DOM, selector |
| **Page Objects** | Berinteraksi dengan elemen UI | Logika bisnis |
| **Klien API** | Memanggil endpoint backend | Elemen UI |
| **Layer Data** | Membuat data test | Page object, API |

## 📁 Struktur Proyek

```
e2e/
├── config/
│   └── env.config.ts              # Konfigurasi environment & timeout dinamis
├── fixtures/
│   ├── pages.fixture.ts           # Fixture untuk page object
│   ├── api.fixture.ts             # Fixture untuk klien API
│   └── index.ts                   # Ekspor gabungan semua fixture
├── pages/
│   ├── base.page.ts               # Halaman dasar dengan method umum
│   └── register.page.ts           # Page object halaman register
├── services/
│   └── register.usecase.ts        # Logika bisnis registrasi
├── api/
│   ├── base-api.client.ts         # Klien API dasar dengan penanganan error
│   └── auth.api.ts                # Layanan API autentikasi
├── data/
│   ├── generators/
│   │   └── user.generator.ts      # Data test dinamis (Faker + timestamp)
│   └── static/
│       └── register.data.ts       # Data test statis & konstanta
├── utils/
│   └── wait.util.ts               # Strategi tunggu dinamis
└── specs/
    └── auth/
        └── register/
            └── register.spec.ts   # Semua test case register (REG-01 s/d REG-26)
```

## 🔧 Prasyarat

- **Node.js**: >= 25.0.0
- **npm**: >= 11.0.0
- **Sistem Operasi**: Windows (bisa diadaptasi untuk macOS/Linux)
- **Aplikasi GroApp**: Harus sudah berjalan di `localhost:5173` (atau URL yang dikonfigurasi)

## 📦 Instalasi

1. **Buka folder proyek**:
   ```bash
   cd "C:\Users\NANDA\OneDrive\Dokumen\Folder Bisma\Testing Groapp"
   ```

2. **Instal dependensi**:
   ```bash
   npm install
   ```

3. **Instal browser Playwright**:
   ```bash
   npx playwright install
   ```

## ⚙️ Konfigurasi

### File Environment

Proyek menggunakan file konfigurasi per environment:

- `.env.dev` - Environment pengembangan (development)
- `.env.staging` - Environment staging
- `.env.example` - Template untuk membuat env baru

### Contoh .env.dev

```env
# URL aplikasi frontend
BASE_URL=http://localhost:5173

# URL Dasar API
API_BASE_URL=https://api-test.groapp.id

# Konfigurasi Timeout (dalam milidetik)
# Timeout dasar untuk semua operasi
BASE_TIMEOUT=15000

# Pengali untuk memperlambat/mempercepat semua timeout
# Berguna saat koneksi lambat atau di environment CI
TIMEOUT_MULTIPLIER=1.5

# Pengenal Environment Test
TEST_ENV=dev
```

### Timeout Dinamis

Semua timeout diturunkan dari `BASE_TIMEOUT` dan `TIMEOUT_MULTIPLIER`:

- **Timeout aksi**: `BASE_TIMEOUT × TIMEOUT_MULTIPLIER` (contoh: 15000 × 1.5 = 22.500ms)
- **Timeout navigasi**: `BASE_TIMEOUT × TIMEOUT_MULTIPLIER × 2` (contoh: 45.000ms)
- **Timeout test**: `BASE_TIMEOUT × TIMEOUT_MULTIPLIER × 3` (contoh: 67.500ms)

Untuk environment yang lebih lambat (staging, CI), tingkatkan `TIMEOUT_MULTIPLIER` agar test tidak gagal karena timeout.

## 🚀 Menjalankan Test

### Jalankan Semua Test (Direkomendasikan)

```bash
npm test
```

### Jalankan di Environment Tertentu

```bash
# Development
npm run test:dev

# Staging  
npm run test:staging
```

### Jalankan Berdasarkan Kategori

```bash
# Hanya smoke test (kasus positif)
npm run test:smoke

# Hanya regression test (negatif, edge, keamanan, API)
npm run test:regression
```

### Jalankan dengan Mode UI

```bash
npm run test:ui
```

### Jalankan dengan Tampilan Browser (headed)

```bash
npm run test:headed
```

### Jalankan dalam Mode Debug

```bash
npm run test:debug
```

### Lihat Laporan HTML

```bash
npm run report
```

### Jalankan Test Case Tertentu

```bash
# Jalankan test berdasarkan ID
npx playwright test -g "REG-01"

# Jalankan beberapa test sekaligus
npx playwright test -g "REG-0[1-5]"
```

## 📊 Cakupan Test

### Matriks Test

| ID | Skenario | Kategori |
|----|----------|----------|
| REG-01 | Berhasil register dengan data valid lengkap dan redirect ke verifikasi | ✅ Positif |
| REG-01b | Register dengan nomor HP berbagai format (normalisasi) | ✅ Positif |
| REG-01c | Toggle visibilitas password berfungsi dengan benar | ✅ Positif |
| REG-01d | Indikator keamanan password muncul saat password diisi | ✅ Positif |
| REG-01e | Modal Kebijakan Privasi dan Syarat & Ketentuan dapat dibuka | ✅ Positif |
| REG-01f | Semua field memiliki label yang terhubung (aksesibilitas) | ✅ Positif |
| REG-01g | Navigasi keyboard (Tab) berfungsi antar field | ✅ Positif |
| REG-01h | Form dapat disubmit dengan tombol Enter pada field terakhir | ✅ Positif |
| REG-02 | Nama kosong menampilkan error wajib diisi | ❌ Negatif |
| REG-03 | Email kosong menampilkan error wajib diisi | ❌ Negatif |
| REG-04 | Nomor HP kosong menampilkan error wajib diisi | ❌ Negatif |
| REG-05 | Password kosong menampilkan error wajib diisi | ❌ Negatif |
| REG-06 | Confirm password kosong menampilkan error wajib diisi | ❌ Negatif |
| REG-07 | Semua field kosong menampilkan semua error required | ❌ Negatif |
| REG-08 | Checkbox terms tidak dicentang membuat tombol submit disabled | ❌ Negatif |
| REG-09 | Format email invalid (tanpa @) menampilkan error | ❌ Format |
| REG-09b | Format email invalid (tanpa domain) menampilkan error | ❌ Format |
| REG-10 | Email yang sudah terdaftar ditolak oleh API | ❌ Bisnis |
| REG-11 | Email sama dengan beda huruf besar/kecil dianggap duplikat | ❌ Bisnis |
| REG-12 | Format nomor HP invalid (kurang dari 9 digit) ditolak | ❌ Format |
| REG-12b | Nomor HP dengan huruf dibersihkan otomatis atau ditolak | ❌ Format |
| REG-13 | Password tidak memenuhi kriteria (terlalu pendek) ditolak | ❌ Format |
| REG-13b | Password tanpa huruf kapital ditolak | ❌ Format |
| REG-13c | Password tanpa huruf kecil ditolak | ❌ Format |
| REG-13d | Password tanpa angka ditolak | ❌ Format |
| REG-13e | Password tanpa simbol ditolak | ❌ Format |
| REG-14 | Password dan confirm password tidak sama ditolak | ❌ Bisnis |
| REG-14b | Nama dengan angka ditolak | ❌ Format |
| REG-15 | Input hanya spasi pada nama diperlakukan sebagai kosong | 🔀 Edge |
| REG-15b | Input hanya spasi pada email diperlakukan sebagai kosong | 🔀 Edge |
| REG-16 | Karakter spesial / emoji pada nama ditolak | 🔀 Edge |
| REG-17 | Panjang input mencapai batas maksimal diterima | 🔀 Edge |
| REG-18 | Panjang input di bawah batas minimal ditolak | 🔀 Edge |
| REG-19 | Spasi di awal/akhir nama di-trim otomatis | 🔀 Edge |
| REG-20 | Input XSS pada nama di-escape dan tidak dieksekusi | 🔒 Keamanan |
| REG-20b | Beberapa payload XSS pada berbagai field | 🔒 Keamanan |
| REG-21 | Payload SQL injection pada email ditolak atau di-sanitize | 🔒 Keamanan |
| REG-21b | SQL injection pada nama ditolak atau di-sanitize | 🔒 Keamanan |
| REG-22 | Klik submit dua kali berturut-turut hanya mengirim 1 request | 🔒 Keamanan |
| REG-23 | Submit ulang saat request sebelumnya masih pending di-block | 🔒 Keamanan |
| REG-23b | Penanganan error jaringan - tombol kembali aktif setelah error | 🔒 Keamanan |
| REG-23c | Request memiliki header keamanan yang diperlukan | 🔒 Keamanan |
| REG-24 | Verifikasi data hasil register benar-benar tersimpan di API | 🌐 API |
| REG-24b | Response API mengandung semua field yang diharapkan | 🌐 API |
| REG-25 | Response API lambat tetap ditangani UI dengan baik | 🌐 API |
| REG-25b | Penanganan timeout - request yang terlalu lama menampilkan error | 🌐 API |
| REG-26 | API mengembalikan error 400/422 ditampilkan dengan pesan yang tepat | 🌐 API |
| REG-26b | API mengembalikan error 500 menampilkan error umum | 🌐 API |
| REG-26c | API mengembalikan error 409 conflict (duplikat) ditampilkan | 🌐 API |
| REG-26d | Beberapa error dari API ditampilkan semua | 🌐 API |

## ✍️ Menulis Test

### Struktur Test

Gunakan fixture yang sudah disediakan:

```typescript
import { test, expect } from '../../../fixtures/index';
import { RegisterUseCase } from '../../../services/register.usecase';
import { generateValidUser } from '../../../data/generators/user.generator';

test('REG-XX: deskripsi test', async ({ page, registerPage, authApi }) => {
  // Persiapan
  const userData = generateValidUser();
  const useCase = new RegisterUseCase(registerPage, authApi);

  // Aksi
  await registerPage.navigate();
  await registerPage.fillForm(userData);
  await registerPage.acceptTerms();
  await registerPage.submit();

  // Pemeriksaan
  await expect(page).toHaveURL(/\/verification/);
});
```

### Menggunakan Page Objects

```typescript
// Method langsung pada page object
await registerPage.fillName('John Doe');
await registerPage.fillEmail('john@gmail.com');
await registerPage.submit();

// Memeriksa status
const isEnabled = await registerPage.isSubmitButtonEnabled();
const hasError = await registerPage.hasErrorMessage('email');
```

### Menggunakan Use Cases

```typescript
// Logika bisnis tingkat tinggi
const useCase = new RegisterUseCase(registerPage, authApi);

// Register dengan opsi
await useCase.registerNewUser(userData, {
  acceptTerms: true,
  verifyWithApi: true,
});

// Isi form dengan blur untuk memicu validasi
await useCase.fillFormWithBlur(userData);

// Memicu validasi wajib diisi
await useCase.triggerRequiredValidation('email');
```

### Menggunakan Generator Data

```typescript
// Membuat data user yang valid (email @gmail.com, HP 08xx, timestamp-based)
const user = generateValidUser();

// Membuat data yang tidak valid
const invalidEmail = generateInvalidEmail('no_at');
const weakPassword = generateWeakPassword('too_short');
const userWithMismatch = generateUserWithPasswordMismatch();

// Membuat payload XSS / SQL injection
const xssPayload = generateXssPayload();
const sqlPayload = generateSqlInjectionPayload();
```

### Menggunakan Utilitas Tunggu

```typescript
import { waitForApiResponse, waitForNavigation } from '../../../utils/wait.util';

// Menunggu respons API
const response = await waitForApiResponse(
  page,
  /\/api\/auth\/register/,
  async () => {
    await registerPage.submit();
  }
);

// Menunggu navigasi
await waitForNavigation(page, () => registerPage.submit());
```

## 📚 Praktik Terbaik

### ✅ YANG HARUS DILAKUKAN

- ✅ Gunakan fixture untuk dependency injection
- ✅ Buat data unik dengan Faker + timestamp (email, nomor HP)
- ✅ Gunakan tunggu dinamis (`waitForResponse`, `waitFor`)
- ✅ Verifikasi respons API untuk memastikan data tersimpan
- ✅ Gunakan method Page Object, jangan manipulasi locator langsung di test
- ✅ Gunakan nama test yang deskriptif dengan ID (REG-XX)
- ✅ Beri tag test dengan `@smoke` atau `@regression`

### ❌ YANG TIDAK BOLEH DILAKUKAN

- ❌ Jangan gunakan `page.waitForTimeout()` statis
- ❌ Jangan hardcode nilai timeout di test
- ❌ Jangan gunakan data statis yang bisa bentrok (email, nomor HP)
- ❌ Jangan akses locator langsung dari test specs
- ❌ Jangan mock panggilan API (gunakan API asli)
- ❌ Jangan lewatkan pembersihan data testing

## 🐛 Pemecahan Masalah

### Test Timeout

**Masalah**: Test timeout karena elemen tidak muncul

**Solusi**:
1. Periksa apakah `BASE_URL` dan `API_BASE_URL` sudah benar di `.env`
2. Tingkatkan `TIMEOUT_MULTIPLIER` untuk environment yang lambat
3. Periksa tab network di browser untuk melihat error API

### Test Tidak Stabil (Flaky)

**Masalah**: Test kadang berhasil kadang gagal

**Solusi**:
1. Gunakan `waitForApiResponse` untuk menunggu panggilan API selesai
2. Gunakan `expect(locator).toBeVisible()` daripada tunggu manual
3. Periksa apakah ada race condition di data (email/nomor HP harus unik)

### Konflik Data Test

**Masalah**: Email/nomor HP sudah terdaftar

**Solusi**:
1. Gunakan `generateValidUser()` yang otomatis membuat data unik berbasis timestamp
2. Implementasi pembersihan di `test.afterEach()` jika perlu
3. Gunakan database test terpisah untuk pengujian

### Variabel Environment Tidak Termuat

**Masalah**: `BASE_URL` bernilai undefined

**Solusi**:
1. Pastikan file `.env.dev` atau `.env.staging` ada
2. Jalankan dengan variabel environment: `TEST_ENV=dev npm test`
3. Periksa apakah `playwright.config.ts` memuat env dengan benar

### Locator Tidak Ditemukan

**Masalah**: `Locator not found: input[name="email"]`

**Solusi**:
1. Periksa apakah selector sudah sesuai dengan aplikasi terbaru
2. Perbarui `register.page.ts` jika ada perubahan UI
3. Gunakan Playwright Inspector: `npx playwright test --debug`

## 📝 Catatan Penting

- **Tanpa Mocking**: Semua test mengakses API asli, pastikan environment testing stabil
- **Pembersihan Data**: User testing akan menumpuk di database, implementasi pembersihan jika perlu
- **Dukungan Browser**: Test berjalan di Chromium, Firefox, dan WebKit dengan 1 worker agar tidak berat
- **Siap CI/CD**: Konfigurasi sudah mendukung CI dengan retry dan eksekusi paralel
- **Format Data**: Email menggunakan domain `@gmail.com`, nomor HP menggunakan format `08xx` (format Indonesia asli)

## 🤝 Kontribusi

Saat menambah test case baru:

1. Tambahkan ID test di komentar (REG-XX)
2. Perbarui matriks test di README
3. Ikuti layer Clean Architecture
4. Buat data test yang unik (gunakan generator)
5. Gunakan tunggu dinamis
6. Tambahkan tag yang sesuai (`@smoke` / `@regression`)

## 📞 Dukungan

Untuk pertanyaan atau masalah:
- Periksa dokumentasi Playwright: https://playwright.dev
- Review rencana test: `docs/test-plan-register-playwright.md`
- Periksa CLAUDE.md untuk instruksi AI agent

---

**Dibuat dengan ❤️ menggunakan Playwright + TypeScript + Clean Architecture**
