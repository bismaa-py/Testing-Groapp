# Rangkuman Sederhana: Project Testing GroApp

Anggap saja ini catatan belajar kamu. Ditulis pakai bahasa sehari-hari + banyak perumpamaan, biar gampang diinget.

---

## 1. Project ini sebenarnya ngapain sih?

Ini **bukan** aplikasi GroApp-nya. Ini "robot penguji" yang tugasnya buka browser sendiri, isi form pendaftaran, klik tombol, terus cek apakah semuanya jalan dengan benar — semua otomatis, tanpa kamu harus klik-klik manual tiap kali mau ngetes.

Ada 42 skenario yang dicek: mulai dari "daftar berhasil", "kalau nama dikosongin errornya muncul gak", sampai "kalau ada orang jahat coba masukin kode berbahaya, ke-block gak".

---

## 2. Kenapa dipecah jadi banyak folder/file? Kenapa gak taruh semua di 1 file aja?

Bayangin kalau semua kode ditaruh di 1 file panjang. Suatu hari tombol "Daftar" di GroApp ganti nama jadi "Sign Up", kamu harus cari-cari di ratusan baris kode, di puluhan tempat yang nyebut tombol itu, terus ganti satu-satu. Capek dan gampang ada yang kelewat.

Makanya dipecah rapi, biar **kalau ada 1 hal yang berubah, kamu cuma perlu edit di 1 tempat aja**. Ini prinsip yang bakal muncul terus di rangkuman ini.

Susunannya kira-kira begini, dari yang "paling deket ke test" sampai "paling deket ke aplikasi":

```
Test (apa yang mau dicek)
   ↓
Use Case (langkah-langkah ceritanya gimana)
   ↓
Page Object & API (cara teknis: klik di mana, panggil alamat mana)
   ↓
Data (angka/teks buat ngisi form)
```

---

## 3. Page Object — "juru kunci" tiap halaman

File: `base.page.ts` dan `register.page.ts`

Bayangin tiap halaman website punya 1 "juru kunci" yang hafal semua tombol dan kolom di halaman itu. Kalau kamu (test) mau isi nama, kamu gak perlu tahu di mana persisnya kolom nama itu — tinggal bilang ke juru kuncinya: "isiin nama dong". Juru kuncinya yang tahu caranya.

- **`base.page.ts`** = kemampuan dasar yang **semua** juru kunci punya (buka halaman, isi kolom, klik tombol, cek kolom kelihatan apa gak). Ini kayak "SOP umum" yang berlaku di semua halaman.
- **`register.page.ts`** = juru kunci **khusus halaman Register**. Dia tahu persis di mana kolom nama, email, tombol daftar, dll — karena dia "mewarisi" kemampuan dasar dari `base.page.ts`, terus nambahin pengetahuan spesifik halaman Register.

**Kenapa penting?** Kalau UI Register berubah (misal kolom nama pindah posisi), kamu **cuma edit `register.page.ts`** — gak perlu sentuh 42 file test yang ada. Bayangin kalau gak ada "juru kunci" ini, setiap test harus hafal sendiri lokasi tombol — 1 perubahan UI = ubah di 42 tempat. Ribet kan.

---

## 4. Use Case — "buku resep" alur pendaftaran

File: `register.usecase.ts`

Kalau Page Object itu "juru kunci per-tombol", Use Case itu **resep lengkap**: "buka halaman → isi semua kolom → centang setuju → klik daftar → cek juga ke server apa datanya beneran kesimpen".

Kenapa dipisah dari Page Object? Karena ini soal **urutan cerita**, bukan soal "cara klik tombol". Kalau nanti alurnya berubah (misal ditambah "isi captcha dulu sebelum daftar"), kamu tinggal edit resep ini 1 kali, gak perlu ubah cara klik tombolnya satu-satu.

Resep ini juga bisa punya "pilihan": mau langsung daftar aja, atau sambil dicek juga ke server? Itu diatur di sini, bukan di juru kunci (Page Object).

---

## 5. Folder `api/` — jalur pintas langsung ke "dapur" (server)

File: `base-api.client.ts` dan `auth.api.ts`

Kalau Page Object itu ngetes lewat "pintu depan" (buka browser, isi form, klik), folder `api/` ini jalur **pintas langsung ke dapur/server**, gak lewat tampilan sama sekali. Gunanya: mastiin data yang tadi diisi di form itu **beneran kesimpen** di database, bukan cuma "kelihatannya" berhasil doang di layar.

- **`base-api.client.ts`** = alat umum buat "ngomong" ke server (kirim data, terima jawaban, tangani kalau error)
- **`auth.api.ts`** = daftar "pertanyaan spesifik" yang bisa ditanyakan ke server soal akun (daftar, login, verifikasi email, dll)

---

## 6. Folder `data/` — 2 macam sumber data

Ada 2 folder: `generators/` dan `static/`. Bedanya gampang:

- **`generators/`** = data yang **selalu beda tiap kali dicoba**, kayak mesin nomor antrian. Kenapa harus beda? Karena kalau daftar pakai email yang sama 2x, server bakal nolak ("email udah kepake"). Jadi tiap test jalan, email/nomor HP-nya dibikin baru pakai jam+random.
- **`static/`** = data yang **sengaja dibikin tetap**, kayak nomor telepon kantor yang gak pernah ganti. Dipakai buat kasus yang justru **butuh** nilai pasti, contoh: nyoba daftar pakai email yang emang udah kedaftar dari awal (buat ngetes "seharusnya ditolak"), atau nyocokin pesan error yang muncul di layar sama teks yang seharusnya tampil.

Gampangnya: **butuh data beda-beda tiap kali → generators. Butuh data yang sama persis tiap kali → static.**

---

## 7. Folder `fixtures/` — "pelayan" yang siapin alat sebelum test mulai

File: `pages.fixture.ts`, `api.fixture.ts`, `index.ts`

Bayangin sebelum masak, ada asisten dapur yang udah nyiapin semua alat masak di meja — kamu (test) tinggal masak, gak perlu ambil alat sendiri satu-satu dari lemari.

- **`pages.fixture.ts`** = asisten yang nyiapin "juru kunci halaman Register" (`registerPage`) siap pakai
- **`api.fixture.ts`** = asisten yang nyiapin "jalur pintas ke server" (`authApi`) siap pakai
- **`index.ts`** = "kasir" yang gabungin ke-2 asisten di atas jadi 1 paket, biar 1 test bisa pakai keduanya sekaligus, tinggal minta dengan nulis nama alatnya di dalam kurung:

```typescript
test('daftar akun', async ({ registerPage, authApi }) => {
  // keduanya udah siap pakai, gak perlu bikin sendiri
});
```

---

## 8. Config (`env.config.ts`) — "papan pengaturan" biar gak hardcode angka

File: `env.config.ts`, dibantu file `.env.dev`/`.env.staging`

Daripada nulis angka waktu tunggu (misal 15 detik) di banyak tempat di kode, semua angka itu diatur dari 1 tempat: file `.env`. Kalau server lagi lemot (misal pas testing di komputer server, bukan di laptop sendiri), kamu tinggal ubah 1 angka di file `.env`, semua waktu tunggu otomatis ikut nambah — gak perlu ubah kode test manapun.

---

## 9. `Promise<void>` — cuma istilah teknis buat "tunggu dulu, gak ada hasil balik"

- Kalau kamu pesan makanan online, kamu gak langsung dapet makanannya — kamu dapet "tanda terima" dulu, terus nunggu sampai bener-bener dianter. Itu namanya `Promise` (janji).
- `void` artinya "gak ada yang dikasih balik". Jadi `Promise<void>` = "tindakan ini butuh nunggu sebentar (klik, isi form), tapi setelah selesai gak ada hasil yang perlu diambil — yang penting cuma 'udah kelar apa belum'".
- Bandingannya: `Promise<boolean>` itu nunggu juga, tapi **ada** hasilnya (misal jawaban ya/tidak — "kolom ini kelihatan gak?").

---

## 10. Soal `xpath=ancestor::div[@role="group"]`

Ini cara "naik ke atas" buat nyari elemen. Analoginya: "saya tahu persis di mana kamar mandi (input password), dari situ saya naik ke rumahnya (div pembungkus), baru dari rumah itu saya cari pintu depannya (tombol show/hide password)". Dipakai karena tombol show/hide itu sendiri gak punya "nama" yang unik, jadi harus dicari lewat "patokan" yang jelas dulu (input password), baru geser ke elemen di sekitarnya.

---

## Benang merah dari semua ini

Satu prinsip yang keulang terus dari awal sampai akhir:

> **Kalau ada yang berubah, cukup 1 tempat yang diedit — efeknya otomatis nyebar ke semua test lain.**

Locator UI diedit di Page Object. Alur cerita diedit di Use Case. Endpoint server diedit di API Client. Angka waktu tunggu diedit di file `.env`. Itulah kenapa arsitektur ini dipakai — biar project testing yang isinya puluhan/ratusan test tetep gampang dirawat, gak jadi berantakan.