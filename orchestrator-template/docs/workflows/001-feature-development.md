# SOP: FEA — Feature Development

Panduan pengembangan fitur baru dari requirement hingga handover.

---

## Overview

Feature development dimulai dari requirement/PRD/user story → berakhir di handover doc yang siap di-deliver. Semua fase wajib dilalui kecuali ada documented exception.

## Urutan Fase

```
[plan] → [design] → [implement] → [test] → [review] → [release-prep]
```

## Fase: plan

**Agent:** `planner`  
**Input:** Requirement doc / PRD / user story  
**Output:** Task manifest + atomic task list

1. Baca requirement dengan seksama
2. Identifikasi: scope, non-scope, acceptance criteria
3. Pecah jadi atomic task — satu task per layer, satu task per unit kerja
4. Tulis task manifest di `docs/agent-workflow/{sop}/{slug}/manifest.md`
5. Tulis setiap task file di `docs/agent-workflow/{sop}/{slug}/tasks/`
6. Update run summary fase `plan`

## Fase: design

**Agent:** `architect`  
**Input:** Task manifest, requirement  
**Output:** Desain kontrak (interface, schema, API contract)

1. Baca task manifest
2. Untuk setiap task yang butuh desain:
   - Definisikan entity/schema jika domain layer
   - Definisikan API contract jika ada endpoint baru
   - Definisikan DTO structure jika ada data transformation
   - Definisikan interface/port jika ada abstraksi baru
3. Tulis desain di `docs/agent-workflow/{sop}/{slug}/design/`
4. Update run summary fase `design`
5. **Quality gate:** Desain sudah di-review leader sebelum lanjut ke implement

## Fase: implement

**Agent:** `implementer`  
**Input:** Task file, desain kontrak  
**Output:** Kode yang tertulis di filesystem

1. Baca task file yang ditugaskan
2. Baca desain kontrak yang relevan
3. Baca `docs/constitution/001-architecture-principles.md` — pastikan tidak violate
4. Implement sesuai Definition of Done di task file
5. Tulis kode → test → fix until pass
6. Update task file dengan hasil (file yang berubah, blocker, catatan)
7. Update run summary fase `implement` per layer agent

> Implementer boleh dipecah per layer: `implementer-domain`, `implementer-infra`, `implementer-presentation`.

## Fase: test

**Agent:** `test-runner`  
**Input:** Task manifest, implementasi  
**Output:** Test result report

1. Jalankan lint + typecheck
2. Jalankan unit test
3. Jalankan integration test (jika applicable)
4. Collect hasil → write report
5. Jika ada failure → assign ke implementer terkait untuk fix
6. Update run summary fase `test` dengan hasil

## Fase: review

**Agent:** `reviewer`  
**Input:** Implementasi, task manifest, desain  
**Output:** Review report

1. **Scope review:** Apakah semua task di manifest sudah dikerjakan? Apakah ada extra scope?
2. **Architecture review:** Apakah implementasi sesuai arsitektur principles?
3. **Code quality:** Naming, complexity, error handling, test coverage
4. **Security check:** Trust boundary, input validation, credential handling
5. Tulis review report → update run summary
6. Jika ada blocker → assign fix ke implementer

## Fase: release-prep

**Agent:** `doc-writer`  
**Input:** Semua run summary + output dari fase sebelumnya  
**Output:** Handover doc + changelog + docs update

1. Baca semua run summary
2. Tulis handover doc di `docs/agent-workflow/{sop}/{slug}/handover.md`
3. Update/update changelog
4. Jika ada docs baru yang perlu ditambahkan ke repo (README, API docs), tulis sekarang
5. Update run summary fase `release-prep`
6. Leader tandai pekerjaan selesai → kirim notifikasi

## Quality Gate Checklist (Wajib!)

Sebelum release-prep dimulai, semua ini harus hijau:

- [ ] `plan` phase done
- [ ] `design` phase done
- [ ] `implement` phase done (semua task)
- [ ] `test` phase done — lint pass, typecheck pass, unit test pass, integration test pass
- [ ] `review` phase done — semua blocker resolved
- [ ] Tidak ada known limitation yang Unresolved dengan impact High/Critical
