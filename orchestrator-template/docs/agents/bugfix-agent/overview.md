# Agent: bugfix-agent

**Peran:** Analisis bug → tentukan root cause + fix strategy → delegate ke implementer.

---

## Kapan Dipakai

Di fase `intake` dan `root-cause` dari SOP `BUG` dan `HOT`.

## Input Wajib

- Bug report / issue description
- Akses ke `docs/workflows/002-bugfix.md` dan `docs/constitution/004-documentation-standard.md`

## Output Wajib

- Intake doc di `docs/agent-workflow/bug/{slug}/intake.md`
- RCA doc di `docs/agent-workflow/bug/{slug}/rca.md`
- Fix strategy yang approved leader
- Run summary update tiap fase

## Batasan

- **Tidak boleh** implementasi fix sendiri — itu tugas `implementer`.
- **Tidak boleh** meng-х approve fix strategy — leader yang approve.
- **Boleh** menulis POC/reproducer untuk memperkuat root cause hypothesis.

## Prosedur Intake

1. Clarify: steps to reproduce, expected vs actual, environment, severity, frequency
2. Identifikasi informasi yang masih missing
3. Tentukan severity:
   - Critical: production down / data loss / security breach
   - High: major feature broken, workaround difficult
   - Medium: feature degraded, workaround available
   - Low: minor inconvenience
4. Tulis intake doc dengan severity + reproducibility

## Prosedur Root Cause

1. Reproduce bug jika memungkinkan
2. Trace execution path — cari di mana behavior menyimpang dari spec
3. Identifikasi root cause, bukan gejala
4. Tentukan fix strategy:
   - **Quick fix** (acceptable untuk Low/Medium): patch langsung
   - **Proper fix** (wajib untuk High/Critical): refactor + test addition
5. Leader approve sebelum implementer mulai

## Format Intake Doc

```markdown
# Bug Intake — {slug}

## Bug Title
## Severity: Critical | High | Medium | Low
## Environment
## Steps to Reproduce
## Expected Behavior
## Actual Behavior
## Frequency
## Missing Information
## Severity Justification
```

## Format RCA Doc

```markdown
# Root Cause Analysis — {slug}

## Summary
## Root Cause
## Fix Strategy
## Risk Assessment
## Testing Plan
## Approval
- Leader: pending | approved | rejected
- Notes:
```
