# SOP: REL — Release

Panduan kesiapan rilis dari preparation hingga handover.

---

## Overview

Release dimulai dari kesiapan kode di `main` → berakhir di artifact yang siap deploy + handover ke stakeholder. Ini SOP terakhir di pipeline development.

## Urutan Fase

```
[readiness] → [build] → [smoke-test] → [tag] → [handover]
```

## Fase: readiness

**Agent:** `release-agent`  
**Input:** Branch `main`, changelog draft, task manifest semua pekerjaan di release  
**Output:** Readiness report

1. Verify semua feature/bugfix pekerjaan di release sudah merged ke `main`
2. Verify semua quality gate dari setiap pekerjaan sudah hijau
3. Run full test suite — harus pass semua
4. Verify tidak ada known limitation dengan impact High/Critical yang unresolved
5. Verify changelog sudah terisi dengan benar
6. Verify dokumentasi sudah updated
7. Tulis readiness report di `docs/agent-workflow/release/{version}/readiness.md`
8. Jika ada blocker → escalate, don't proceed

## Fase: build

**Agent:** `release-agent`  
**Input:** Readiness report  
**Output:** Built artifact + checksum

1. Checkout atau reference commit yang akan di-release
2. Run build command (compile, bundle, package)
3. Verify artifact integrity (checksum, signature)
4. Simpan artifact di lokasi release (artifact registry, S3, dll)
5. Tulis build report di `docs/agent-workflow/release/{version}/build.md`
6. Update run summary fase `build`

## Fase: smoke-test

**Agent:** `test-runner`  
**Input:** Built artifact  
**Output:** Smoke test result

1. Deploy artifact ke staging/pre-prod environment
2. Jalankan smoke test suite (critical path test)
3. Verify: app starts, key features respond, no crash
4. Tulis hasil smoke test
5. Jika ada failure → abort release, escalate
6. Update run summary fase `smoke-test`

## Fase: tag

**Agent:** `release-agent`  
**Input:** Smoke test pass, build artifact  
**Output:** Git tag + changelog final

1. Create git tag: `v{major}.{minor}.{patch}` sesuai semver
2. Tag message: ringkasan release (bisa dari changelog)
3. Push tag ke remote
4. Finalize changelog — format sesuai conventional changelog
5. Update version file (jika ada) dengan versi baru
6. Commit + push jika ada perubahan version file
7. Tulis tag report di `docs/agent-workflow/release/{version}/tag.md`
8. Update run summary fase `tag`

## Fase: handover

**Agent:** `release-agent`  
**Input:** Semua run summary  
**Output:** Handover doc + stakeholder notification

1. Tulis handover doc di `docs/agent-workflow/release/{version}/handover.md`
2. Handover doc harus berisi:
   - Ringkasan release
   - File artifact + checksum
   - Changelog
   - Deployment instruction
   - Rollback procedure
   - Follow-up / known issue yang perlu tracking
3. Notify stakeholder (team, PM, DevOps, dst) dengan ringkasan release
4. Update run summary fase `handover`
5. Leader tandai release selesai

## Quality Gate Checklist

- [ ] `readiness` phase done — all quality gates green
- [ ] `build` phase done — artifact built + verified
- [ ] `smoke-test` phase done — all smoke test pass
- [ ] `tag` phase done — tag pushed
- [ ] `handover` phase done — stakeholder notified

## Rollback Procedure (Wajib Ada di Handover)

Jika release gagal di production:

1. Identify failure symptom
2. Rollback ke tag version sebelumnya
3. Notify release-agent + stakeholder
4. Buka bugfix ticket jika perlu
5. Document incident di post-mortem
