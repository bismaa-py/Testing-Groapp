# BUG — Fix — Run Summary

## Status
✅ selesai

## Ringkasan
POM refactor — tambah use case methods untuk mock + phone normalization. Spec di-update untuk panggil use case, bukan direct page access.

## Keputusan Kunci

1. **Use case baru**:
   - `submitAndCaptureResponse(page)` — wrap `waitForApiResponse` + submit
   - `submitWithMockedError(page, mockResponse)` — mock + submit + cleanup
   - `submitTwiceWithDuplicateMock(page, data)` — request 1 real, request 2 mocked 409
   - `normalizePhone(phone)` — strip leading 0

2. **Spec changes**:
   - REG-01: pakai `useCase.normalizePhone()`
   - REG-10, REG-11: pakai `useCase.submitTwiceWithDuplicateMock()`
   - REG-13, REG-13b/c/d/e: pakai `useCase.submitWithMockedError()`
   - REG-14: client-side validation (no `waitForApiResponse`)
   - REG-24, REG-24b: pakai `useCase.submitAndCaptureResponse()`

3. **Removed**: `waitForApiResponse` import di spec (tidak dipakai lagi).

## File yang Berubah

### Layer: Application / Services
- `e2e/services/register.usecase.ts` — tambah 4 methods baru + imports

### Layer: Presentation / Specs
- `e2e/specs/auth/register/register.spec.ts` — refactor 9 tests

## Blocker
Tidak ada.

## Validasi
- TypeScript typecheck — pass (pre-existing DOM lib errors tidak terkait fix ini)

## Handoff
→ Fase `test`: re-run test suite, verify hijau
