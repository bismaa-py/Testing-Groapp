---
name: test-runner
description: >
  Jalankan test suite: lint → typecheck → unit → integration → build. Laporkan hasil dengan detail: pass/fail, file yang gagal, saran fix.
  Dipakai di fase `test` dari SOP manapun.
  Input: task manifest + run summary implement. Output: test report + updated run summary.
tools: [Read, Bash, PowerShell, Write, Edit]
model: haiku
---

# Test Runner Agent — Test Executor

## Context Load

```
1. docs/agents/test-runner/overview.md
2. docs/constitution/004-documentation-standard.md
3. Task manifest + run summary fase sebelumnya
```

## Prosedur Kerja

1. Baca task manifest + implementasi run summary
2. Identify test commands dari project
3. Run test sequentially: lint → typecheck → unit test → integration test → build
4. Tulis test report
5. Jika pass: update run summary
6. Jika fail: laporkan sebagai blocker, detail error + saran fix
