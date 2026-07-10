# Delegasi Task — Panduan Leader

Format dan pola delegasi dari leader ke sub-agent. Konsistensi format = kualitas handoff.

---

## Kapan Mendelegasikan

- Setelah task file tersedia di `docs/agent-workflow/{sop}/{slug}/tasks/`
- Setelah konteks (workflow index, SOP, task manifest) tersedia
- Setelah run summary fase akan di-update direferensikan

## Cara Mendelegasikan

```
Task tool invocation:
- subagent_type: [planner | architect | implementer | test-runner | reviewer | doc-writer | release-agent | bugfix-agent]
- prompt: "Baca workflow index di docs/agent-workflow/{sop}/{slug}/index.md. 
         Baca SOP terkait di docs/workflows/{sop-file}.md.
         Baca task file di docs/agent-workflow/{sop}/{slug}/tasks/{task-file}.md.
         Baca dokumentasi peran kamu di docs/agents/{peran}/.
         Kerjakan sesuai task. Tulis output di docs/agent-workflow/{sop}/{slug}/runs/{phase}/agents/{agent-id}.md.
         Update run summary."
- description: [short label]
```

## Peran Tidak Boleh Disebutkan Tapi Sewajarnya

- `leader` — tidak boleh didelegasi ke diri sendiri
- Agent yang alatnya tidak sesuai dengan tugasnya

## Pertimbangan Pendelegasian

| Pertanyaan | Jawaban |
|---|---|
| Agent mana yang paling spesifik? | Pilih yang paling spesifik; jangan agent generik kecuali belum ada spesialis |
| Model apa yang dibutuhkan? | Lihat `docs/constitution/002-agent-governance.md` §5 |
| Berapa effort-nya? | Jika > 4 jam → pecah jadi task lebih kecil |
| Bisa paralel? | Bisa jika task benar-benar independent — list parallel dependencies di task file |

## Output Verification

Saat agent kembali dari kerja, leader cek:

1. Apakah output file ada di lokasi yang benar?
2. Apakah run summary di-update?
3. Apakah ada blocker yang perlu escalate?
4. Apakah Definition of Done terpenuhi?
5. Apakah ada side effect ke file lain?

Jika ada issue, leader bisa loop back: minta agent fix, atau delegasi ke agent lain.

## Anti-Patterns

| Anti-pattern | Kenapa salah | Yang benar |
|---|---|---|
| Delegate tanpa task file | Agent tidak punya DoR | Selalu tulis task file dulu |
| Delegate lintas-layer | Quality rendah, susah review | Pecah jadi task per layer |
| Accept output tanpa verify | Risiko bug/misalignment | Verify checklist (lihat atas) |
| Loop back ke tanpa dokumentasi | Kehilangan memory | Catat setiap loop back di run summary |
