# Workflow Index — Fix Register Test Errors

## Metadata

| Field | Value |
|-------|-------|
| SOP | BUG |
| Slug | register-test-errors |
| Status | `test` phase (running) |
| Started | 2026-07-08 |
| Root cause identified | 2026-07-08 |

## Phase Status

| Phase | Status | Agent |
|-------|--------|-------|
| `intake` | ✅ selesai | Leader |
| `root-cause` | ✅ selesai | Leader |
| `fix` | ✅ selesai | Leader |
| `test` | 🔄 berjalan | test-runner |
| `review` | ⏳ menunggu | reviewer |
| `release-prep` | ⏳ menunggu | doc-writer |

## Ringkasan

Fix 12 test cases yang gagal di `register.spec.ts`. Root cause: (A) phone normalization UI, (B) permissive test API env, (C) client-side vs server-side validation confusion.

## Scope

- Fix `register.spec.ts`
- Extend `register.usecase.ts` dengan mock helpers
- Dokumen `docs/constitution/` dan `docs/workflows/`

## Non-Scope

- Tidak mengubah aplikasi GroApp itu sendiri
- Tidak menambah test case baru
- Tidak split spec file

## Link ke Run Summary

- [intake + root-cause](runs/intake-root-cause/summary.md)
- [fix](runs/fix/summary.md)
