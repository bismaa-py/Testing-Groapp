---
name: orchestrator-system-overview
description: Multi-agent orchestrator template — struktur folder, SOP, roster agent, workflow-as-docs pattern
metadata:
  type: reference
---

# System Overview

Template multi-agent orchestrator dengan Leader + Sub-Agent dan Workflow-as-Docs.

## Struktur Inti

```
docs/constitution/   → aturan governance (stabil)
docs/workflows/      → SOP (semi-stabil)
docs/agents/         → dokumentasi peran agent
docs/agent-workflow/ → state per pekerjaan (dinamis)
.claude/agents/      → executable agent definition
.claude/templates/   → skeleton dokumen
```

## SOP

- `FEA` — Feature Development: plan → design → implement → test → review → release-prep
- `BUG` — Bugfix: intake → root-cause → fix → test → review → release-prep
- `REL` — Release: readiness → build → smoke-test → tag → handover
- `HOT` — Hotfix: intake → fix → test → review → fast-track-release

## Roster Agent

leader, planner, architect, implementer, test-runner, reviewer, doc-writer, bugfix-agent, release-agent.

## Prinsip Utama

1. Dokumen sebagai kebenaran — semua keputusan tertulis, tidak ada oral tradition
2. Satu task = satu agent = satu layer — tidak lintas layer
3. Workflow-as-docs — instruksi di .md, bukan di prompt permanent
4. Quality gate wajib — lint/typecheck/test sebelum approve
5. Handover doc di akhir — scope, file berubah, known limitation, rollback
