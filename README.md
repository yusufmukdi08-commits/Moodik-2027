# MOODIK — Apa Kabarmu?

Landing page program pulang gratis Kacamatamoo. Frontend dan server: Next.js; hosting: Vercel; database: Supabase PostgreSQL.

    npm install
    npm run dev

## Data online (fase 2)

- Project Supabase: Moodik 2027 (Singapore).
- `lib/stories.ts`: membaca cerita terpublikasi dari Supabase Data API pada setiap request server. Tidak ada array dummy di runtime.
- `public.stories`: data publik saja, tanpa informasi pribadi pendaftar. RLS dan column grants mengizinkan baca cerita published; pengunjung tidak dapat mengubah data.
- `supabase/migrations/`: skema yang diterapkan ke database online.
- `supabase/seed.sql`: delapan contoh cerita fiktif, ditandai `is_demo=true`. Bukan pendaftar aktual. Jangan jalankan ulang di produksi setelah data contoh dihapus.
- `types/story.ts`: bentuk data yang diterima komponen.
- `components/`: Orbit (maksimal 8 avatar), StoryCarousel (maksimal 100 cerita), Modal, Avatar, Landing.
- `app/globals.css`: tampilan brand.

Edit data lewat Supabase Table Editor. Set `published=true` untuk tampil, `false` untuk menyembunyikan. Urutkan dengan `sort_order`. Foto opsional: `photo_url`; null menampilkan siluet. Refresh halaman untuk melihat perubahan.

Konfigurasi publik bawaan di `lib/stories.ts` dapat dioverride dengan `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (lihat `.env.example`). Kunci publishable bukan rahasia dan tidak memiliki izin tulis. Jangan commit secret key, service_role key, atau data pribadi.

Pendaftaran masih ditutup. Formulir, validasi server, tabel privat pendaftar, dan admin/moderasi belum diimplementasikan. Jangan memasukkan data pribadi ke tabel cerita publik.

## Admin internal

Buka `/admin`. Dashboard server-side membaca semua cerita dan menyediakan pencarian, filter, tambah/edit, publish/unpublish. Tidak ada fungsi hapus permanen. Login menggunakan Supabase Auth (email dan password), cookie HttpOnly, dan RLS. Hanya anggota tabel `admin_users` dengan UUID terverifikasi yang dapat melihat draft atau menulis cerita. Buat user di Authentication → Users, lalu tambahkan UUID-nya ke tabel `admin_users` dari dashboard Supabase. Jangan kirim kata sandi lewat chat atau memasukkannya ke repository. Tidak ada self-service signup di UI admin.

## Pendaftaran (fase 3)

- CTA menuju `/daftar`: empat langkah responsif; landing page tetap tidak scroll.
- Kota asal: 514 kabupaten/kota dari dataset Kemendagri 2025, sumber dan lisensi di `docs/registration-cities-LICENSE.txt`. Destination hanya Semarang, Solo, Surabaya.
- `registration_settings` menyimpan status buka/tutup; default ditutup agar tidak menerima PII sebelum launch. Admin membuka dari `/admin/pendaftar`.
- `moodik-register` (Supabase Edge Function) menerima multipart form dengan publishable API key, memeriksa status, rate limit, honeypot, ukuran dan jenis file, serta validasi data. Key secret hanya berasal dari default secrets Edge Function. Satu pendaftaran per email. Tidak ada secret di Vercel.
- Foto dan screenshot berada pada bucket privat `moodik-registration-files`. Browser re-encode profil ke JPEG dan fungsi menghapus metadata JPEG; bukti follow tidak dipublikasikan.
- Admin dapat memeriksa gambar melalui route terotentikasi, mengubah status verifikasi dan seleksi secara terpisah, serta memublikasikan cerita hanya setelah terverifikasi dan memiliki persetujuan publikasi. Profil publik diakses melalui route yang mengecek status cerita. Nomor WA, email, media sosial, kota asal, jawaban kabar dan bukti follow tidak muncul di tabel cerita publik.
- Nomor registrasi menggunakan ID enam digit (MDK-000009 dst), berbeda dari story contoh/manual. Belum ada pengiriman email/WhatsApp otomatis.
- Sebelum campaign massal: uji submit riil dengan data yang berizin, review wording persetujuan dan kebijakan retensi/penghapusan, pertimbangkan CAPTCHA/anti-bot tambahan, kapasitas/quota Storage, serta Auth leaked password protection untuk admin jika tersedia.

