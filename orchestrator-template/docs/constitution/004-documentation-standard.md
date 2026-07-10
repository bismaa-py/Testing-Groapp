# Documentation Standard

Standar bikin dokumen — wajib diikuti setiap agent saat menghasilkan output. Ini memastikan konsistensi lintas sesi, lintas agent, dan lintas project.

---

## 1. Prinsip Umum

1. **Satu file, satu tujuan.** Jangan campur ringkasan + detail teknis + hasil test + keputusan desain dalam satu file.
2. **Natural, bukan dump.** Tulis untuk menjawab pertanyaan konkret — bukan copy-paste reasoning mentah.
3. **Scoped ke tugasnya.** Agent hanya menulis docs untuk hal dalam boundary tugasnya. Info di luar scope → tulis sebagai blocker/follow-up, bukan explanation panjang.
4. **Referensi, bukan duplikasi.** Jika aturan sudah ada di `docs/constitution/*`, cukup link. Jangan salin ulang.
5. **Update, bukan tambah tanpa batas.** Update bagian relevan; jangan menambah entri baru terus sampai tidak terbaca.
6. **Bahasa konsisten.** Bahasa Indonesia untuk komunikasi tim, Inggris untuk istilah teknis/kode.
7. **Selalu ada next step.** Setiap docs hasil kerja wajib menutup dengan langkah berikutnya atau status jelas (selesai/blocked/menunggu review).

## 2. Jenis Dokumen & Lokasi

| Jenis | Lokasi | Dibuat oleh | Isi wajib |
|---|---|---|---|
| **Workflow Index** | `docs/agent-workflow/{sop}/{slug}/index.md` | Leader | ringkasan pekerjaan, SOP, status tiap fase, link run |
| **Run Summary** | `docs/agent-workflow/{sop}/{slug}/runs/{phase}/summary.md` | Leader / agent fase | ringkasan fase, keputusan kunci, file berubah, blocker, hasil validasi, handoff |
| **Agent Output** | `docs/agent-workflow/{sop}/{slug}/runs/{phase}/agents/{id}.md` | Agent | input dibaca, keputusan, file dibuat/ubah, blocker, rekomendasi |
| **Task File** | `docs/agent-workflow/{sop}/{slug}/tasks/{slug}.md` | Planner / Leader | DoR, objective, scope, acceptance criteria, DoD |
| **Handover Doc** | `docs/agent-workflow/{sop}/{slug}/handover.md` | Leader | ringkasan fitur, scope/non-scope, file berubah, dependency, hasil validasi, known limitation, rollback notes, follow-up |
| **Docs Referensi** | `docs/{folder}/README.md` atau sesuai konteks | Doc-writer | tujuan, cara pakai, dependency, contoh, batasan |

## 3. Checklist Sebelum Nyatakan "Docs Selesai"

- [ ] Ditulis di path yang benar sesuai jenisnya
- [ ] Tidak mencampur lebih dari satu jenis dokumen
- [ ] Tidak menyalin isi `docs/constitution/*` — cukup refer/link
- [ ] Ada bagian status/next-step di akhir
- [ ] Bahasa & format heading konsisten
- [ ] Blocker ditulis lengkap (dampak, workaround, follow-up, owner)
- [ ] Docs referensi punya: tujuan, cara pakai, dependency, batasan

## 4. Skeleton — Run Summary

```markdown
# {phaseCode} — {Nama Fase} — Run Summary

## Status
<selesai | berjalan | blocked>

## Ringkasan
<1-3 kalimat>

## Keputusan Kunci
- ...

## File yang Berubah
- ...

## Blocker
<tidak ada / deskripsi>

## Hasil Validasi
lint/typecheck/build/test — pass/fail

## Handoff
<apa untuk fase/agent berikutnya>
```

## 5. Skeleton — Agent Output

```markdown
# {agent-id} — {nama-agent}

## Input yang Dibaca
- ...

## Yang Dikerjakan
<ringkas>

## Keputusan
- ...

## File Dibuat/Diubah
- ...

## Blocker / Catatan
<tidak ada / deskripsi>

## Rekomendasi untuk Agent Berikutnya
<opsional>
```

## 6. Skeleton — Handover

```markdown
# Handover — {nama pekerjaan}

## Ringkasan Fitur
## Scope
## Non-Scope
## File yang Berubah
Domain:
Application:
Infrastructure:
Presentation:
Tests:
Docs:
Config:

## Dependency (API/SDK/Env)
## Hasil Validasi
## Hasil Review
## Known Limitation
- Limitation:
- Impact:
- Workaround:
- Follow-up:
- Owner:

## Rollback Notes
## Follow-up Task
```

## 7. Task File — Skeleton

```markdown
# {sop}-{seq:03d}-{verb}-{object}

## Definition of Ready
- [ ] Requirement jelas
- [ ] Layer/agent primary ditentukan
- [ ] Acceptance criteria ada

## Objective
<1-2 kalimat: apa tujuan task ini>

## Scope
<apa yang masuk>
- ...

## Non-Scope
<apa yang TIDAK masuk — penting!>
- ...

## Acceptance Criteria
- [ ] ...

## Definition of Done
- [ ] Kode/code change written + reviewed
- [ ] Unit test written + pass
- [ ] Lint/typecheck pass
- [ ] Run summary di-update

## Validasi
<cara test manual / command untuk verify>

## Result
<diisi setelah task selesai: apa yang dihasilkan, blocker, catatan>
```
