# Task Governance — Aturan Task & Manifest

---

## 1. Task Manifest

Setiap pekerjaan wajib punya task manifest — dokumen yang menjawab:

- **Apa** yang dikerjakan
- **Siapa** yang mengerjakan (primary agent)
- **Kapan** sudah selesai (Definition of Done)
- **Validasi** apa yang harus pass

Task manifest disimpan di `docs/agent-workflow/{sop}/{slug}/manifest.md`.

## 2. Task Types

| Tipe | Deskripsi | Contoh |
|---|---|---|
| `plan` | Task breakdown | Pecah PRD jadi atomic task list |
| `design` | Desain kontrak/interface | Definisikan API schema, entity schema |
| `implement` | Penulisan kode | Tulis use case, repository, UI component |
| `test` | Penulisan/test execution | Tulis unit test, jalankan integration test |
| `review` | Review kode/arsitektur | Architecture boundary check, code review |
| `docs` | Dokumentasi | Handover, API docs, README |
| `release` | Rilis | Tag version, build artifact, changelog |

## 3. Atomic Task Rules

- **Satu task = satu layer = satu agent primary.**
- Task tidak boleh blocked by another task yang sama-level — jika ada dependency, itu harus explicit di task manifest.
- Task yang tidak bisa dipecah lebih lanjut tetap dianggap atomic meskipun effort-nya 4-8 jam.
- Task yang bisa selesai dalam < 30 menit boleh digabung dengan task related — tapi harus masuk akal secara domain.

## 4. Definition of Ready (DoR)

Task boleh dimulai jika:
- [ ] Requirement jelas dan spesifik
- [ ] Layer/tanggung jawab agent sudah ditentukan
- [ ] Acceptance criteria sudah ada (minimal 1)
- [ ] Tidak ada blocker eksternal (dependensi, keputusan arsitektur tertunda)

## 5. Definition of Done (DoD)

Task dianggap selesai jika:
- [ ] Kode/code change sudah written + reviewed
- [ ] Unit test sudah written + pass (jika applicable)
- [ ] Lint/typecheck pass
- [ ] Run summary fase terkait sudah di-update
- [ ] Output agent sudah ditulis ke `docs/agent-workflow/.../agents/`

## 6. Blocker Handling

Jika task blocked:
1. Tuliskan blocker di task file dan run summary
2. Isi: **apa** yang memblokir, **siapa** yang harus decide, **apa** alternatifnya
3. Leader decide: skip task (dengan catatan), wait, atau escalate
4. Jangan biarkan task berjalan terus tanpa klarifikasi

## 7. Task Slug Convention

Format: `{sop}-{seq:03d}-{verb}-{object}`

Contoh: `feat-001-design-user-entity`, `fix-002-implement-auth-token-refresh`

`seq` di-reset per SOP per pekerjaan. `verb` pakai past tense untuk consistency.
