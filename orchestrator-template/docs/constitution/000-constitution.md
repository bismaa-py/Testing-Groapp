# Constitution — GroApp Register E2E Testing

Aturan non-negotiable untuk proyek testing ini. Berlaku untuk semua kontributor dan AI agent.

---

## 1. Dokumen sebagai Sumber Kebenaran

- Semua keputusan arsitektur, aturan kerja, dan batasan tanggung jawab **wajib tertulis** di `docs/`.
- Tidak ada "oral tradition" — yang tidak tertulis tidak berlaku.
- Doc yang sudah ada **di-update**, bukan ditambah terus di bawahnya sampai tidak terbaca.
- Referensi ke dokumen lain pakai link, bukan salin ulang isinya.

## 2. Layer Architecture Wajib Dipatuhi

```
Test Specs → Use Case → Page Objects / API Client → Data & Utils
```

- Test specs **tidak boleh** akses page object locators langsung.
- Test specs **tidak boleh** taruh mock/assertion di luar use case layer.
- Use case **tidak boleh** tahu detail DOM atau selector.
- Page objects **tidak boleh** berisi logika bisnis.
- API client **tidak boleh** akses elemen UI.

## 3. No Mocking untuk API Real

- Semua test mengakses API nyata (`api-test.groapp.id`).
- Mocking hanya boleh untuk: error response (REG-26 series), timeout simulation, network failure simulation.
- Jika API permissive terhadap validasi tertentu → mock response-nya, jangan skip test.

## 4. Data Unik Wajib

- Semua email, nomor HP, registration ID → menggunakan timestamp + random string.
- Tidak boleh hardcode data statis yang bisa bentrok antar test atau antar run.

## 5. Timeout Dinamis

- Semua `waitForTimeout` statis dilarang.
- Timeout dari `env.config.ts`: `BASE_TIMEOUT × TIMEOUT_MULTIPLIER`.
- Untuk test lambat → naikkan `TIMEOUT_MULTIPLIER`, jangan tambah `waitForTimeout`.

## 6. Quality Gate

Sebelum pekerjaan selesai:
1. `npm run test` — semua test hijau
2. TypeScript typecheck pass
3. Tidak ada `any` type baru

## 7. Perubahan Constitution

- Perubahan hanya boleh lewat proses: ajukan, tunggu review, baru apply.
