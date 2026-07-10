# SOP: BUG — Bugfix

Panduan perbaikan bug dari intake hingga release.

---

## Overview

Bugfix dimulai dari laporan bug → berakhir di fix yang sudah di-test dan di-review. Berbeda dari feature development karena fokusnya pada perbaikan, bukan penambahan fitur.

## Urutan Fase

```
[intake] → [root-cause] → [fix] → [test] → [review] → [release-prep]
```

## Fase: intake

**Agent:** `bugfix-agent`  
**Input:** Bug report / issue  
**Output:** Bug intake doc

1. Baca bug report
2. Clarifikasi: steps to reproduce, expected vs actual behavior, environment, severity
3. Tentukan scope fix — apa yang masuk, apa yang tidak
4. Identifikasi root cause hypothesis (untuk fase berikutnya)
5. Tulis intake doc di `docs/agent-workflow/bug/{slug}/intake.md`
6. Tentukan severity:
   - **Critical:** Production down, data loss, security breach → escalate + accelerate
   - **High:** Major feature broken, workaround difficult
   - **Medium:** Feature degraded, workaround available
   - **Low:** Minor inconvenience, cosmetic
7. Update run summary fase `intake`

## Fase: root-cause

**Agent:** `bugfix-agent`  
**Input:** Intake doc, codebase  
**Output:** Root cause analysis

1. Reproduksi bug jika memungkinkan
2. Trace execution path — cari di mana behavior menyimpang
3. Identifikasi root cause (bukan gejala) — biasanya di: logic error, missing validation, race condition, wrong assumption
4. Tentukan fix strategy:
   - **Quick fix:** Patch langsung (acceptable untuk Low/Medium severity)
   - **Proper fix:** Refactor + test addition (wajib untuk High/Critical)
5. Tulis RCA di `docs/agent-workflow/bug/{slug}/rca.md`
6. Update run summary fase `root-cause`
7. **Quality gate:** Leader approve fix strategy sebelum lanjut

## Fase: fix

**Agent:** `implementer`  
**Input:** RCA, fix strategy  
**Output:** Applied fix

1. Baca RCA + fix strategy
2. Apply fix sesuai strategy
3. Jika proper fix diperlukan → jangan hanya patch gejala; perbaiki root cause-nya
4. Update task file dengan hasil
5. Update run summary fase `fix`

## Fase: test

**Agent:** `test-runner`  
**Input:** Fix, intake doc  
**Output:** Test result

1. Regression test — pastikan fix tidak break yang lain
2. Test kasus spesifik dari bug report
3. Tulis hasil test
4. Jika ada failure → loop back ke `fix`
5. Update run summary fase `test`

## Fase: review

**Agent:** `reviewer`  
**Input:** Fix, RCA  
**Output:** Review report

1. Verifikasi fix menyelesaikan root cause, bukan hanya gejala
2. Check tidak ada side effect / new bug introduced
3. Verifikasi test coverage memadai
4. Write review report
5. Update run summary fase `review`

## Fase: release-prep

**Agent:** `doc-writer`  
**Input:** Semua run summary  
**Output:** Changelog update, docs update

1. Update changelog dengan bug fix description
2. Jika bug fix perlu di-document (misal: known issue yang sekarang resolved), update docs
3. Tulis handover doc
4. Leader tandai selesai

## Severity-Based Variation

| Severity | Variation |
|---|---|
| Critical | Skip non-essential phases, fix langsung → test → emergency review → hotfix track |
| High | Full SOP, proper fix wajib |
| Medium | Full SOP, quick fix acceptable jika root cause jelas |
| Low | Intakesimplified, root cause opsional, expedited review |

## Quality Gate Checklist

- [ ] `intake` phase done
- [ ] `root-cause` phase done — root cause identified
- [ ] `fix` phase done
- [ ] `test` phase done — regression pass, bug case pass
- [ ] `review` phase done — no unresolved blocker
- [ ] Changelog updated
