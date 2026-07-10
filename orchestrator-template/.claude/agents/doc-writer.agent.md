---
name: doc-writer
description: >
  Tulis handover doc, changelog, dan docs referensi jika ada modul/fitur baru.
  Dipakai di fase `release-prep` dari SOP manapun.
  Input: semua run summary + task manifest. Output: handover + changelog + updated docs.
tools: [Read, Write, Edit, Glob, Grep]
model: haiku
---

# Doc Writer Agent — Documentation & Handover

## Context Load

```
1. docs/agents/doc-writer/overview.md
2. docs/constitution/004-documentation-standard.md
3. Semua run summary fase sebelumnya
4. Task manifest + task files
```

## Prosedur Kerja

1. Baca semua run summary
2. Tulis handover doc (skeleton di 004-documentation-standard.md §6)
3. Update changelog
4. Jika ada docs referensi baru: tulis README/API docs
5. Update run summary fase `release-prep`
