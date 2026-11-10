# Spec: Tipe Peserta SEMTIK 2026 (Mahasiswa & UMKM)

Terakhir diperbarui: 2026-11-09

## Tujuan

Form pendaftaran SEMTIK 2026 menerima dua tipe peserta:

- **Mahasiswa**
- **UMKM**

Tipe peserta menentukan field yang tampil dan tabel database tujuan.

## Aturan bisnis

### Mahasiswa

Field wajib:

- `nim` (3-10 karakter, disimpan sebagai string agar leading zero aman)
- `email` (unik)
- `nama`
- `universitas`
- `fakultas`
- `prodi`

Universitas memakai Select dengan opsi:

- `Universitas Al-Khairiyah`
- `Lainnya`

Jika `Lainnya`:

- Muncul input manual `universitasLainnya`.
- `fakultas` dan `prodi` berubah dari Select menjadi input teks bebas.

Jika `Universitas Al-Khairiyah`:

- `fakultas` dan `prodi` memakai dropdown kampus yang sudah ada di form.

### UMKM

Field wajib:

- `email` (unik)
- `nama`
- `bidang` (bergerak di bidang apa)
- `kota` (dari kota mana)

Tidak ada NIM, universitas, fakultas, atau prodi.

### Duplikat & kuota

- Email dicek lintas kedua tabel (`peserta_mahasiswa` dan `peserta_umkm`).
- NIM hanya dicek di `peserta_mahasiswa`.
- Total peserta untuk progress bar = jumlah baris kedua tabel.
- Unik email lintas tabel hanya dijaga di level aplikasi; constraint DB hanya unik per tabel.

## Skema database

Tabel `peserta_mahasiswa` (hasil rename dari `peserta_semtik`):

| Kolom | Tipe | Catatan |
| --- | --- | --- |
| id | uuid | PK, default `gen_random_uuid()` |
| nim | varchar | unique, not null, string |
| nama | varchar | not null |
| email | varchar | unique, not null |
| universitas | text | not null |
| fakultas | varchar | not null |
| prodi | varchar | not null |
| qr_code | text | unique, not null |
| is_checked_in | boolean | not null, default false |
| is_email_sent | boolean | not null, default false (dipakai sistem email eksternal) |
| email_sent_at | timestamptz | nullable |
| checked_in_at | timestamptz | nullable |
| created_at | timestamptz | not null, default now() |
| updated_at | timestamptz | not null, default now() |

Tabel `peserta_umkm`:

| Kolom | Tipe | Catatan |
| --- | --- | --- |
| id | uuid | PK, default `gen_random_uuid()` |
| nama | text | not null |
| email | text | unique, not null |
| bidang | text | not null |
| kota | text | not null |
| qr_code | text | unique, not null |
| is_checked_in | boolean | not null, default false |
| checked_in_at | timestamptz | nullable |
| created_at | timestamptz | not null, default now() |
| updated_at | timestamptz | not null, default now() |

Data lama pada `peserta_semtik` dipertahankan dan otomatis diberi `universitas = 'Universitas Al-Khairiyah'`.

## File terkait

- `db/schema.ts` - definisi Drizzle kedua tabel.
- `validations/peserta.ts` - satu schema flat + `superRefine` kondisional per tipe peserta.
- `components/daftar-seminar/regist-form.tsx` - UI kondisional Mahasiswa/UMKM.
- `servers/register-action.ts` - cek duplikat lintas tabel dan insert ke tabel yang sesuai.
- `servers/slot.service.ts` - jumlah peserta dari kedua tabel.

## Alur form

1. User memilih Tipe Peserta. Default awal: `mahasiswa`.
2. Mengganti tipe mereset semua field khusus tipe sebelumnya.
3. Email dan Nama selalu tampil.
4. Tipe Mahasiswa menampilkan NIM, Universitas, Fakultas, Prodi.
5. Tipe UMKM menampilkan Bidang dan Kota.
6. Submit memanggil `createRegistration`; sukses redirect ke `/daftar-seminar/berhasil`.

## Catatan untuk model berikutnya

- Jalankan `npx tsc --noEmit` dan `npm run lint` sebelum menyelesaikan perubahan.
- Migrasi database pada perubahan ini **dijalankan manual** (rename tabel + create tabel), bukan lewat riwayat `drizzle-kit`. Jangan langsung `drizzle-kit push` tanpa memeriksa diff, karena bisa mencoba drop kolom/skema yang tidak ada di snapshot.
- Schema database aktual sebelumnya sudah berbeda dari `db/schema.ts` (id uuid, nim varchar, kolom `is_email_sent`/`email_sent_at`). `db/schema.ts` sudah diselaraskan dengan kondisi aktual.
- Belum ada automated test. Verifikasi manual yang sudah dilakukan: insert mahasiswa, insert UMKM, dan penolakan email duplikat lintas tabel lewat `createRegistration`.
- `form.watch` memicu warning React Compiler (`react-hooks/incompatible-library`); ini warning yang sudah ada pola-nya, bukan error.

## Kemungkinan pengembangan

- Tambahkan constraint email unik lintas tabel di level DB jika dibutuhkan (butuh tabel induk atau trigger).
- Tambahkan `is_email_sent`/`email_sent_at` untuk UMKM bila sistem email juga mencakup UMKM.
- Tambahkan automated test untuk `createRegistration`.
