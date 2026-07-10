# BUG — Intake + Root-Cause — Run Summary

## Status
✅ selesai

## Ringkasan
Analisis 12 error contexts dari `test-results/`. Identifikasi 5 pola kegagalan dan 1 architectural violation (POM bypass).

## Keputusan Kunci

1. **Root cause banyak**: Test env (`api-test.groapp.id`) permissive — tidak enforce password rules, tidak reject duplicate emails dengan 409. Bukan bug aplikasi, tapi test expectation mismatch.
2. **Fix strategy**: Mock response untuk API-permissive cases; assert UI behavior untuk client-side validation; normalize phone value.
3. **Architectural violation**: Fix awal taruh `page.route()` + assertion langsung di spec — melanggar layer architecture. Wajib refactor ke use case.

## File yang Berubah
- `test-results/*/error-context.md` (read-only, 12 files)

## Blocker
Tidak ada.

## Handoff
→ Fase `fix`: Leader apply fixes + POM refactor (spec → use case → page object)
