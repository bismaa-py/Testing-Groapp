# Agent Governance — Aturan Penamaan & Lifecycle

---

## 1. Penamaan Agent

Format: `{peran}` — nama deskriptif sederhana.

| Peran | Deskripsi |
|---|---|
| `leader` | Orchestrator utama, tidak mengerjakan kode langsung |
| `planner` | Pecah requirement jadi task manifest |
| `architect` | Desain kontrak/interface sebelum implementasi |
| `implementer` | Implementasi kode per layer |
| `test-runner` | Jalankan test, laporkan hasil |
| `reviewer` | Code review, scope review |
| `doc-writer` | Dokumentasi & handover |
| `bugfix-agent` | Alur bugfix |
| `release-agent` | Alur release |

> Jika agent perlu dipecah per layer, nama jadi `{peran}-{layer}` — contoh: `implementer-domain`, `implementer-infra`.

## 2. Agent Executable File

Setiap agent punya file di `.claude/agents/{nama}.agent.md`:

```yaml
---
name: planner
description: >
  Ubah requirement/PRD jadi task manifest + atomic task list.
  Dipakai di fase `plan` dari SOP manapun.
  Input: requirement doc. Output: task manifest + task files.
tools: [Read, Glob, Grep, Write, Edit, Bash, PowerShell]
model: sonnet   # bisa beda per agent sesuai kompleksitas
---

[Brief instructions — ringkas, fokus pada scope dan boundary, bukan step-by-step]
```

**`description` harus unik antar agent** — leader pakai ini untuk memilih agent yang tepat.

## 3. Dokumentasi Peran

Setiap agent punya deskripsi peran di `docs/agents/{peran}/`:
- `overview.md` — kapan dipakai, input wajib, output wajib, batasan
- `*.md` lain sesuai fase (misal: `docs/agents/planner/plan.md`)

## 4. Lifecycle Agent

```
1. Leader tentukan SOP → tahu urutan fase
2. Leader buat workflow index di docs/agent-workflow/{sop}/{slug}/
3. Leader delegasi task ke agent sesuai fase
4. Agent baca: workflow index + task file + docs/agents/{peran}/
5. Agent kerja → tulis output ke docs/agent-workflow/.../agents/{id}.md
6. Agent update run summary fase terkait
7. Leader verifikasi output sebelum lanjut ke fase berikutnya
8. Jika ada blocker → Leader catat di run summary + handoff ke fase/agent berikutnya
```

## 5. Model Per Agent

| Agent | Model | Alasan |
|---|---|---|
| leader | sonnet | Kebutuhan tertinggi — multi-step reasoning, strategi |
| architect | sonnet | Desain kompleks, trade-off analysis |
| planner | sonnet | Task breakdown butuh context awareness |
| implementer | haiku | Kode sudah jelas dari task manifest, hemat |
| test-runner | haiku | Eksekusi mekanis, laporan ringkas |
| reviewer | sonnet | Code review butuh pemahaman arsitektur |

> Model boleh di-override di frontmatter agent file jika kebutuhan berubah.

## 6. Model per Workflow

Agent yang dipakai dalam SOP `feature-development` tidak harus sama model-nya dengan yang dipakai di `bugfix` atau `release`. Yang penting: description harus akurat, dan `tools` harus cukup untuk menjalankan tugas.
